import AdminLib "../lib/admin";
import CoursesLib "../lib/courses";
import List "mo:core/List";
import CommonTypes "../types/common";
import CourseTypes "../types/courses";

mixin (
  courses : List.List<CourseTypes.Course>,
  courseState : { var nextCourseId : Nat },
  adminState : { var adminEmail : Text; var adminPasswordHash : Text },
) {
  public shared func adminCreateCourse(
    token : Text,
    input : CourseTypes.CreateCourseInput,
  ) : async { #ok : CourseTypes.Course; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    let course = CoursesLib.createCourse(courses, courseState, input);
    #ok(course)
  };

  public query func getPublishedCourses() : async [CourseTypes.Course] {
    CoursesLib.getPublishedCourses(courses)
  };

  public shared func adminGetAllCourses(
    token : Text,
  ) : async { #ok : [CourseTypes.Course]; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    #ok(CoursesLib.getAllCourses(courses))
  };

  public query func getCourseById(
    id : CourseTypes.CourseId
  ) : async { #ok : CourseTypes.Course; #err : CommonTypes.ApiError } {
    switch (CoursesLib.getCourseById(courses, id)) {
      case (?c) #ok(c);
      case null #err(#notFound("Course not found"));
    }
  };

  public shared func adminUpdateCourse(
    token : Text,
    id : CourseTypes.CourseId,
    input : CourseTypes.UpdateCourseInput,
  ) : async { #ok : CourseTypes.Course; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    switch (CoursesLib.updateCourse(courses, id, input)) {
      case (?c) #ok(c);
      case null #err(#notFound("Course not found"));
    }
  };

  public shared func adminDeleteCourse(
    token : Text,
    id : CourseTypes.CourseId,
  ) : async { #ok; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    if (CoursesLib.deleteCourse(courses, id)) {
      #ok
    } else {
      #err(#notFound("Course not found"))
    }
  };

  public shared func adminTogglePublishStatus(
    token : Text,
    id : CourseTypes.CourseId,
  ) : async { #ok : CourseTypes.Course; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    switch (CoursesLib.togglePublishStatus(courses, id)) {
      case (?c) #ok(c);
      case null #err(#notFound("Course not found"));
    }
  };
};
