import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function cleanTestData() {
  console.log('========================================================');
  console.log('🧹 Starting Emperor Backend Test Data Cleanup...');
  console.log('========================================================');

  // 1. Count existing test entries
  const enquiriesCount = await prisma.contactEnquiry.count();
  const applicationsCount = await prisma.careerApplication.count();
  const resumeDir = path.resolve(process.cwd(), 'private_uploads', 'resumes');

  console.log(`Found:`);
  console.log(`- ${enquiriesCount} Contact Enquiries`);
  console.log(`- ${applicationsCount} Career Applications`);

  // 2. Delete Contact Enquiries (cascades to EnquiryNote)
  const deletedNotes = await prisma.enquiryNote.deleteMany({});
  const deletedEnquiries = await prisma.contactEnquiry.deleteMany({});
  console.log(`✓ Deleted ${deletedEnquiries.count} enquiries and ${deletedNotes.count} enquiry notes.`);

  // 3. Delete Career Applications (cascades to ApplicationNote, ApplicationStatusHistory)
  const deletedAppNotes = await prisma.applicationNote.deleteMany({});
  const deletedHistories = await prisma.applicationStatusHistory.deleteMany({});
  const deletedApps = await prisma.careerApplication.deleteMany({});
  console.log(`✓ Deleted ${deletedApps.count} job applications, ${deletedAppNotes.count} notes, and ${deletedHistories.count} history records.`);

  // 4. Clean physical test resumes
  if (fs.existsSync(resumeDir)) {
    const files = fs.readdirSync(resumeDir);
    let deletedFilesCount = 0;
    for (const file of files) {
      if (file !== '.gitkeep') {
        const filePath = path.join(resumeDir, file);
        fs.unlinkSync(filePath);
        deletedFilesCount++;
      }
    }
    console.log(`✓ Cleaned ${deletedFilesCount} test resume file(s) from ${resumeDir}.`);
  }

  // 5. Clean test audit logs associated with enquiries/applications
  const deletedAuditLogs = await prisma.auditLog.deleteMany({
    where: {
      entity: {
        in: ['ContactEnquiry', 'CareerApplication', 'JobApplication', 'Enquiry'],
      },
    },
  });
  console.log(`✓ Cleaned ${deletedAuditLogs.count} test audit log entries.`);

  // 6. Verify preserved live data
  const usersCount = await prisma.adminUser.count();
  const jobsCount = await prisma.jobOpening.count();
  const blogsCount = await prisma.blogPost.count();
  const projectsCount = await prisma.portfolioProject.count();
  const settingsCount = await prisma.websiteSetting.count();

  console.log('========================================================');
  console.log('✨ Database is now clean & live-ready!');
  console.log('Preserved Live Content:');
  console.log(`- Admin Users: ${usersCount}`);
  console.log(`- Job Openings: ${jobsCount}`);
  console.log(`- Published Blogs: ${blogsCount}`);
  console.log(`- Portfolio Projects: ${projectsCount}`);
  console.log(`- Website Settings: ${settingsCount}`);
  console.log('========================================================');
}

cleanTestData()
  .catch((err) => {
    console.error('❌ Error during cleanup:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
