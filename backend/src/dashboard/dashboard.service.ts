import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EnquiryStatus, ApplicationStatus, ContentStatus } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {
    // 1. Enquiries Stats
    const [
      totalEnquiries,
      newEnquiries,
      contactedEnquiries,
      qualifiedEnquiries,
      convertedEnquiries,
      closedEnquiries,
    ] = await Promise.all([
      this.prisma.contactEnquiry.count({ where: { isArchived: false } }),
      this.prisma.contactEnquiry.count({ where: { status: EnquiryStatus.NEW, isArchived: false } }),
      this.prisma.contactEnquiry.count({ where: { status: EnquiryStatus.CONTACTED, isArchived: false } }),
      this.prisma.contactEnquiry.count({ where: { status: EnquiryStatus.QUALIFIED, isArchived: false } }),
      this.prisma.contactEnquiry.count({ where: { status: EnquiryStatus.CONVERTED, isArchived: false } }),
      this.prisma.contactEnquiry.count({ where: { status: EnquiryStatus.CLOSED, isArchived: false } }),
    ]);

    // 2. Career Applications Stats
    const [
      totalApplications,
      newApplications,
      underReviewApplications,
      shortlistedApplications,
      interviewScheduledApplications,
      selectedApplications,
      rejectedApplications,
    ] = await Promise.all([
      this.prisma.careerApplication.count({ where: { isArchived: false } }),
      this.prisma.careerApplication.count({ where: { status: ApplicationStatus.NEW, isArchived: false } }),
      this.prisma.careerApplication.count({ where: { status: ApplicationStatus.UNDER_REVIEW, isArchived: false } }),
      this.prisma.careerApplication.count({ where: { status: ApplicationStatus.SHORTLISTED, isArchived: false } }),
      this.prisma.careerApplication.count({ where: { status: ApplicationStatus.INTERVIEW_SCHEDULED, isArchived: false } }),
      this.prisma.careerApplication.count({ where: { status: ApplicationStatus.SELECTED, isArchived: false } }),
      this.prisma.careerApplication.count({ where: { status: ApplicationStatus.REJECTED, isArchived: false } }),
    ]);

    // 3. Blog Stats
    const [
      publishedBlogPosts,
      draftBlogPosts,
      scheduledBlogPosts,
    ] = await Promise.all([
      this.prisma.blogPost.count({ where: { status: ContentStatus.PUBLISHED } }),
      this.prisma.blogPost.count({ where: { status: ContentStatus.DRAFT } }),
      this.prisma.blogPost.count({ where: { status: ContentStatus.SCHEDULED } }),
    ]);

    // 4. Portfolio Stats
    const [
      publishedProjects,
      draftProjects,
    ] = await Promise.all([
      this.prisma.portfolioProject.count({ where: { status: ContentStatus.PUBLISHED } }),
      this.prisma.portfolioProject.count({ where: { status: ContentStatus.DRAFT } }),
    ]);

    // 5. Active Job Openings
    const activeJobs = await this.prisma.jobOpening.count({ where: { isPublished: true } });

    // 6. Recent Enquiries
    const recentEnquiries = await this.prisma.contactEnquiry.findMany({
      where: { isArchived: false },
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        service: true,
        status: true,
        createdAt: true,
      },
    });

    // 7. Recent Applications
    const recentApplications = await this.prisma.careerApplication.findMany({
      where: { isArchived: false },
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        fullName: true,
        email: true,
        roleTitle: true,
        status: true,
        createdAt: true,
      },
    });

    // 8. Recent Activities
    const recentActivities = await this.prisma.auditLog.findMany({
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { id: true, name: true, role: true } },
      },
    });

    return {
      enquiries: {
        total: totalEnquiries,
        new: newEnquiries,
        byStatus: {
          NEW: newEnquiries,
          CONTACTED: contactedEnquiries,
          QUALIFIED: qualifiedEnquiries,
          CONVERTED: convertedEnquiries,
          CLOSED: closedEnquiries,
        },
      },
      applications: {
        total: totalApplications,
        awaitingReview: newApplications,
        byStatus: {
          NEW: newApplications,
          UNDER_REVIEW: underReviewApplications,
          SHORTLISTED: shortlistedApplications,
          INTERVIEW_SCHEDULED: interviewScheduledApplications,
          SELECTED: selectedApplications,
          REJECTED: rejectedApplications,
        },
      },
      blog: {
        published: publishedBlogPosts,
        drafts: draftBlogPosts,
        scheduled: scheduledBlogPosts,
        total: publishedBlogPosts + draftBlogPosts + scheduledBlogPosts,
      },
      portfolio: {
        published: publishedProjects,
        drafts: draftProjects,
        total: publishedProjects + draftProjects,
      },
      jobs: {
        active: activeJobs,
      },
      recentEnquiries,
      recentApplications,
      recentActivities,
    };
  }
}
