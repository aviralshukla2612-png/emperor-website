/**
 * Master Acceptance Test Suite — Emperor Smart Solutions Production CMS & API
 * Verifies all 5 core business workflows directly against PostgreSQL and live API.
 */

import * as fs from 'fs';
import * as path from 'path';

const API_BASE = 'http://localhost:4000/api/v1';

async function runTests() {
  console.log('===============================================================');
  console.log('🧪 Starting Emperor Smart Solutions Acceptance Test Verification');
  console.log('===============================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string) {
    if (condition) {
      console.log(`  ✓ [PASS] ${testName}`);
      passed++;
    } else {
      console.error(`  ✗ [FAIL] ${testName}`);
      failed++;
      throw new Error(`Assertion failed: ${testName}`);
    }
  }

  try {
    // -------------------------------------------------------------
    // Test Auth: Admin Sign In
    // -------------------------------------------------------------
    console.log('--- 1. Authentication & Role Permissions ---');
    const loginRes = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@emperorsmartsolutions.com',
        password: 'EmperorAdmin2026!Secure',
      }),
    });
    assert(loginRes.status === 200, 'Super Admin login succeeded with 200 OK');
    const loginData = await loginRes.json();
    const adminToken = loginData.accessToken;
    assert(loginData.user?.role === 'SUPER_ADMIN', 'Authenticated user role is SUPER_ADMIN');

    // Content Manager login for RBAC check
    const contentLoginRes = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'content@emperorsmartsolutions.com',
        password: 'ContentManager2026!',
      }),
    });
    const contentLoginData = await contentLoginRes.json();
    const contentManagerToken = contentLoginData.accessToken;
    assert(contentLoginData.user?.role === 'CONTENT_MANAGER', 'Content Manager login succeeded');

    // RBAC Security Check: Content Manager accessing Super Admin route
    const rbacAuditRes = await fetch(`${API_BASE}/admin/audit-logs`, {
      headers: { Authorization: `Bearer ${contentManagerToken}` },
    });
    assert(rbacAuditRes.status === 403, 'Content Manager blocked from audit logs (403 Forbidden)');

    // Unauthenticated request check
    const unauthRes = await fetch(`${API_BASE}/admin/audit-logs`);
    assert(unauthRes.status === 401, 'Unauthenticated access rejected (401 Unauthorized)');

    // -------------------------------------------------------------
    // 2. Contact Enquiry Workflow
    // -------------------------------------------------------------
    console.log('\n--- 2. Contact Enquiry Workflow ---');
    const testEnquiryPayload = {
      fullName: 'Aarav Patel',
      email: 'aarav.patel@enterprisecorp.com',
      countryCode: '+91',
      phone: '9876543210',
      service: 'Custom Software Engineering',
      budget: '₹2,00,000 - ₹5,00,000',
      message: 'Looking to architect an AI-driven logistics telematics engine.',
      sourcePage: '/contact',
    };

    const submitEnquiryRes = await fetch(`${API_BASE}/public/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testEnquiryPayload),
    });
    assert(submitEnquiryRes.status === 201, 'Public contact form submitted successfully (201 Created)');
    const submitEnquiryData = await submitEnquiryRes.json();
    const enquiryId = submitEnquiryData.id;
    assert(!!enquiryId, 'Database returned unique enquiry ID');

    // Admin opens enquiry
    const getEnquiryRes = await fetch(`${API_BASE}/admin/enquiries/${enquiryId}`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(getEnquiryRes.status === 200, 'Admin successfully retrieved submitted enquiry');
    const enquiryDetail = await getEnquiryRes.json();
    assert(enquiryDetail.fullName === testEnquiryPayload.fullName, 'Enquiry record matches submitted candidate');
    assert(enquiryDetail.status === 'NEW', 'Initial enquiry status is NEW');

    // Admin updates status to QUALIFIED
    const updateEnquiryRes = await fetch(`${API_BASE}/admin/enquiries/${enquiryId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status: 'QUALIFIED' }),
    });
    assert(updateEnquiryRes.status === 200, 'Enquiry status updated to QUALIFIED');

    // Admin adds internal follow-up note
    const addNoteRes = await fetch(`${API_BASE}/admin/enquiries/${enquiryId}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ note: 'Scheduled architecture discovery meeting with client.' }),
    });
    assert(addNoteRes.status === 201, 'Internal note added to enquiry');

    // Verify persistence after refresh
    const refreshedEnquiryRes = await fetch(`${API_BASE}/admin/enquiries/${enquiryId}`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const refreshedEnquiry = await refreshedEnquiryRes.json();
    assert(refreshedEnquiry.status === 'QUALIFIED', 'Refreshed enquiry confirms status persisted');
    assert(refreshedEnquiry.notes?.length > 0, 'Refreshed enquiry confirms note persisted');

    // CSV export test
    const csvRes = await fetch(`${API_BASE}/admin/enquiries/export`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(csvRes.status === 200, 'Enquiry CSV export succeeded');
    const csvContent = await csvRes.text();
    assert(csvContent.includes('Aarav Patel'), 'Exported CSV contains verified enquiry record');

    // -------------------------------------------------------------
    // 3. Careers & Resume Workflow
    // -------------------------------------------------------------
    console.log('\n--- 3. Careers & Resume Management Workflow ---');
    const uniqueJobSlug = `qa-automation-lead-${Date.now()}`;
    const createJobRes = await fetch(`${API_BASE}/admin/jobs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: 'Lead QA Automation Engineer',
        slug: uniqueJobSlug,
        department: 'Development',
        type: 'Full Time',
        workMode: 'On-Site',
        location: 'Ahmedabad, India',
        experience: '5+ years',
        description: 'Lead automated regression frameworks and distributed performance testing.',
        tags: ['Playwright', 'Jest', 'CI/CD', 'TypeScript'],
        isPublished: true,
      }),
    });
    assert(createJobRes.status === 201, 'Admin created new job opening');
    const jobData = await createJobRes.json();

    // Verify job appears on public careers page
    const publicJobsRes = await fetch(`${API_BASE}/public/jobs`);
    const publicJobs = await publicJobsRes.json();
    const hasJob = publicJobs.some((j: any) => j.slug === uniqueJobSlug);
    assert(hasJob, 'New job opening is publicly accessible via /public/jobs');

    // Create a temporary dummy PDF resume file for real multipart upload
    const dummyResumePath = path.resolve(process.cwd(), 'temp_test_resume.pdf');
    fs.writeFileSync(dummyResumePath, '%PDF-1.4\n1 0 obj\n<< /Title (Test Resume) >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF');

    const formData = new FormData();
    formData.append('fullName', 'Meera Varma');
    formData.append('email', 'meera.varma@candidate.com');
    formData.append('phone', '9123456780');
    formData.append('jobSlug', uniqueJobSlug);
    formData.append('roleTitle', 'Lead QA Automation Engineer');
    formData.append('currentlyWorking', 'Yes');
    formData.append('message', 'Excited to bring 6 years of test automation leadership to Emperor.');
    const resumeBlob = new Blob([fs.readFileSync(dummyResumePath)], { type: 'application/pdf' });
    formData.append('resume', resumeBlob, 'Meera_Varma_CV.pdf');

    const applyRes = await fetch(`${API_BASE}/public/applications`, {
      method: 'POST',
      body: formData,
    });
    assert(applyRes.status === 201, 'Application with resume submitted successfully (201 Created)');
    const applyData = await applyRes.json();
    const applicationId = applyData.id;

    // Clean up temporary dummy file
    if (fs.existsSync(dummyResumePath)) fs.unlinkSync(dummyResumePath);

    // Admin opens candidate application
    const getAppRes = await fetch(`${API_BASE}/admin/applications/${applicationId}`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(getAppRes.status === 200, 'Recruiter retrieved candidate application');
    const appDetail = await getAppRes.json();
    assert(appDetail.fullName === 'Meera Varma', 'Application profile matches submitted data');

    // Secure resume download check
    const resumeDownloadRes = await fetch(`${API_BASE}/admin/applications/${applicationId}/resume`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(resumeDownloadRes.status === 200, 'Authorized resume streaming download succeeded (200 OK)');
    const resumeHeader = resumeDownloadRes.headers.get('content-type');
    assert(resumeHeader?.includes('pdf') || false, 'Resume file served with correct PDF MIME type');

    // Unauthenticated download rejected
    const unauthResumeRes = await fetch(`${API_BASE}/admin/applications/${applicationId}/resume`);
    assert(unauthResumeRes.status === 401, 'Unauthenticated resume download rejected (401 Unauthorized)');

    // Update recruitment stage
    const updateAppRes = await fetch(`${API_BASE}/admin/applications/${applicationId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        status: 'INTERVIEW_SCHEDULED',
        reason: 'Passed initial screening, technical panel scheduled.',
      }),
    });
    assert(updateAppRes.status === 200, 'Candidate status updated to INTERVIEW_SCHEDULED');

    // -------------------------------------------------------------
    // 4. Blog Publishing Workflow
    // -------------------------------------------------------------
    console.log('\n--- 4. Blog & Insights CMS Workflow ---');
    const uniqueBlogSlug = `cloud-kubernetes-patterns-${Date.now()}`;
    const createDraftRes = await fetch(`${API_BASE}/admin/blog`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: 'Kubernetes Multi-Cluster Orchestration in 2026',
        slug: uniqueBlogSlug,
        excerpt: 'Managing multi-region service meshes with Istio and Cilium.',
        content: '## Multi-Cluster Topologies\n\nDeep dive into zero-trust ingress...',
        authorName: 'Emperor Cloud Team',
        status: 'DRAFT',
      }),
    });
    assert(createDraftRes.status === 201, 'Admin created draft blog article');
    const blogData = await createDraftRes.json();

    // Verify draft is NOT publicly accessible
    const publicDraftRes = await fetch(`${API_BASE}/public/blog/${uniqueBlogSlug}`);
    assert(publicDraftRes.status === 404, 'Draft article correctly hidden from public endpoint (404)');

    // Publish article
    const publishRes = await fetch(`${API_BASE}/admin/blog/${blogData.id}/publish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(publishRes.status === 200, 'Admin published blog article');

    // Verify article is now publicly accessible
    const publicPostRes = await fetch(`${API_BASE}/public/blog/${uniqueBlogSlug}`);
    assert(publicPostRes.status === 200, 'Published article is live on public endpoint (200 OK)');
    const livePost = await publicPostRes.json();
    assert(livePost.title === 'Kubernetes Multi-Cluster Orchestration in 2026', 'Public post contains saved title');

    // Unpublish article
    const unpublishRes = await fetch(`${API_BASE}/admin/blog/${blogData.id}/unpublish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(unpublishRes.status === 200, 'Admin unpublished article back to draft');

    // Verify article is hidden again
    const postAfterUnpublish = await fetch(`${API_BASE}/public/blog/${uniqueBlogSlug}`);
    assert(postAfterUnpublish.status === 404, 'Unpublished article returns 404 on public route');

    // -------------------------------------------------------------
    // 5. Portfolio CMS Workflow
    // -------------------------------------------------------------
    console.log('\n--- 5. Portfolio CMS Workflow ---');
    const uniqueProjSlug = `fintech-instant-cross-border-${Date.now()}`;
    const createProjRes = await fetch(`${API_BASE}/admin/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        title: 'Cross-Border Real-Time Clearing Hub',
        slug: uniqueProjSlug,
        shortDescription: 'Multi-rail cross-border clearing system connecting Asian bank APIs.',
        overview: 'Comprehensive architectural case study for high-frequency SWIFT ISO 20022 messaging...',
        clientName: 'Pacific Rim Payment Network',
        industry: 'FinTech & Banking',
        technologies: ['Go', 'Kafka', 'PostgreSQL', 'Docker'],
        services: ['Custom Software Engineering', 'Cloud Infrastructure & DevOps'],
        status: 'DRAFT',
      }),
    });
    assert(createProjRes.status === 201, 'Admin created draft portfolio project');
    const projData = await createProjRes.json();

    // Verify draft is NOT public
    const publicDraftProjRes = await fetch(`${API_BASE}/public/projects/${uniqueProjSlug}`);
    assert(publicDraftProjRes.status === 404, 'Draft project hidden from public portfolio (404)');

    // Publish project
    const publishProjRes = await fetch(`${API_BASE}/admin/projects/${projData.id}/publish`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(publishProjRes.status === 200, 'Admin published portfolio project');

    // Verify live on public endpoint
    const publicLiveProjRes = await fetch(`${API_BASE}/public/projects/${uniqueProjSlug}`);
    assert(publicLiveProjRes.status === 200, 'Published project is live on public endpoint (200 OK)');
    const liveProj = await publicLiveProjRes.json();
    assert(liveProj.clientName === 'Pacific Rim Payment Network', 'Public project contains verified client metadata');

    // -------------------------------------------------------------
    // 6. Dashboard Analytics Live Calculation
    // -------------------------------------------------------------
    console.log('\n--- 6. Live Database Dashboard Analytics ---');
    const dashboardRes = await fetch(`${API_BASE}/admin/dashboard/stats`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(dashboardRes.status === 200, 'Dashboard statistics loaded successfully');
    const stats = await dashboardRes.json();
    assert(typeof stats.enquiries.total === 'number' && stats.enquiries.total > 0, 'Real enquiries count calculated');
    assert(typeof stats.applications.total === 'number' && stats.applications.total > 0, 'Real applications count calculated');
    assert(typeof stats.blog.published === 'number' && stats.blog.published > 0, 'Real published blog count calculated');
    assert(typeof stats.portfolio.published === 'number' && stats.portfolio.published > 0, 'Real published portfolio count calculated');
    assert(stats.recentActivities.length > 0, 'Real administrative audit entries verified');

    console.log('\n===============================================================');
    console.log(`🎉 ALL ACCEPTANCE TESTS PASSED! (${passed} Passed, ${failed} Failed)`);
    console.log('===============================================================\n');
  } catch (err: any) {
    console.error('\n❌ Test execution encountered an error:', err.message);
    process.exit(1);
  }
}

runTests();
