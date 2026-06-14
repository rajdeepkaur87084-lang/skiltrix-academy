export type {
  Course,
  CourseId,
  CreateCourseInput,
  UpdateCourseInput,
  Enquiry,
  EnquiryId,
  CreateEnquiryInput,
  ApiError,
} from "@/backend";

export { PublishStatus } from "@/backend";

export interface AdminUser {
  email: string;
  token: string;
}
