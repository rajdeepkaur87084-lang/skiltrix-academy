import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type ApiError = {
    __kind__: "validationError";
    validationError: string;
} | {
    __kind__: "notFound";
    notFound: string;
} | {
    __kind__: "unauthorized";
    unauthorized: string;
};
export interface CreateEnquiryInput {
    name: string;
    email: string;
    message: string;
    phone: string;
    courseId?: bigint;
}
export type CourseId = bigint;
export interface UpdateCourseInput {
    title: string;
    description: string;
    category: string;
}
export interface Enquiry {
    id: EnquiryId;
    name: string;
    submittedAt: Timestamp;
    isRead: boolean;
    email: string;
    message: string;
    phone: string;
    courseId?: bigint;
}
export interface CreateCourseInput {
    title: string;
    description: string;
    category: string;
}
export type EnquiryId = bigint;
export interface Course {
    id: CourseId;
    title: string;
    createdAt: Timestamp;
    publishStatus: PublishStatus;
    description: string;
    category: string;
}
export enum PublishStatus {
    published = "published",
    draft = "draft"
}
export interface backendInterface {
    adminCreateCourse(token: string, input: CreateCourseInput): Promise<{
        __kind__: "ok";
        ok: Course;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminDeleteCourse(token: string, id: CourseId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminDeleteEnquiry(token: string, id: EnquiryId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminGetAllCourses(token: string): Promise<{
        __kind__: "ok";
        ok: Array<Course>;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminGetAllEnquiries(token: string): Promise<{
        __kind__: "ok";
        ok: Array<Enquiry>;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminLogin(email: string, passwordHash: string): Promise<{
        __kind__: "ok";
        ok: string;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminMarkEnquiryRead(token: string, id: EnquiryId, isRead: boolean): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminTogglePublishStatus(token: string, id: CourseId): Promise<{
        __kind__: "ok";
        ok: Course;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminUpdateCourse(token: string, id: CourseId, input: UpdateCourseInput): Promise<{
        __kind__: "ok";
        ok: Course;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    adminValidateToken(token: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    createEnquiry(input: CreateEnquiryInput): Promise<{
        __kind__: "ok";
        ok: Enquiry;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    getCourseById(id: CourseId): Promise<{
        __kind__: "ok";
        ok: Course;
    } | {
        __kind__: "err";
        err: ApiError;
    }>;
    getPublishedCourses(): Promise<Array<Course>>;
}
