import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import Types "../types/courses";

module {
  public func createCourse(
    courses : List.List<Types.Course>,
    state : { var nextCourseId : Nat },
    input : Types.CreateCourseInput,
  ) : Types.Course {
    let course : Types.Course = {
      id = state.nextCourseId;
      title = input.title;
      description = input.description;
      category = input.category;
      publishStatus = #draft;
      createdAt = Time.now();
    };
    courses.add(course);
    state.nextCourseId += 1;
    course
  };

  public func getAllCourses(courses : List.List<Types.Course>) : [Types.Course] {
    courses.toArray()
  };

  public func getPublishedCourses(courses : List.List<Types.Course>) : [Types.Course] {
    courses.filter(func(c) { c.publishStatus == #published }).toArray()
  };

  public func getCourseById(
    courses : List.List<Types.Course>,
    id : Types.CourseId,
  ) : ?Types.Course {
    courses.find(func(c) { c.id == id })
  };

  public func updateCourse(
    courses : List.List<Types.Course>,
    id : Types.CourseId,
    input : Types.UpdateCourseInput,
  ) : ?Types.Course {
    var updated : ?Types.Course = null;
    courses.mapInPlace(
      func(course) {
        if (course.id == id) {
          let u = { course with
            title = input.title;
            description = input.description;
            category = input.category;
          };
          updated := ?u;
          u
        } else { course }
      }
    );
    updated
  };

  public func deleteCourse(
    courses : List.List<Types.Course>,
    id : Types.CourseId,
  ) : Bool {
    let sizeBefore = courses.size();
    courses.retain(func(c) { c.id != id });
    courses.size() < sizeBefore
  };

  public func togglePublishStatus(
    courses : List.List<Types.Course>,
    id : Types.CourseId,
  ) : ?Types.Course {
    var updated : ?Types.Course = null;
    courses.mapInPlace(
      func(course) {
        if (course.id == id) {
          let newStatus : Common.PublishStatus = switch (course.publishStatus) {
            case (#published) #draft;
            case (#draft) #published;
          };
          let u = { course with publishStatus = newStatus };
          updated := ?u;
          u
        } else { course }
      }
    );
    updated
  };
};
