import Common "common";

module {
  public type CourseId = Nat;

  public type Course = {
    id : CourseId;
    title : Text;
    description : Text;
    category : Text;
    publishStatus : Common.PublishStatus;
    createdAt : Common.Timestamp;
  };

  public type CreateCourseInput = {
    title : Text;
    description : Text;
    category : Text;
  };

  public type UpdateCourseInput = {
    title : Text;
    description : Text;
    category : Text;
  };
};
