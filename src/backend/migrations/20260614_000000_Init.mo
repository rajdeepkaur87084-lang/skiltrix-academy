import List "mo:core/List";
import Time "mo:core/Time";

module {
  type OldActor = {};

  type Course = {
    id : Nat;
    title : Text;
    description : Text;
    category : Text;
    publishStatus : { #draft; #published };
    createdAt : Int;
  };

  type Enquiry = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    courseId : ?Nat;
    message : Text;
    submittedAt : Int;
    isRead : Bool;
  };

  type NewActor = {
    courses : List.List<Course>;
    courseState : { var nextCourseId : Nat };
    enquiries : List.List<Enquiry>;
    enquiryState : { var nextEnquiryId : Nat };
    adminState : { var adminEmail : Text; var adminPasswordHash : Text };
  };

  public func migration(_ : OldActor) : NewActor {
    let courses = List.empty<Course>();
    // Seed sample published courses
    courses.add({
      id = 1;
      title = "Graphic Design";
      description = "Master the fundamentals of graphic design including typography, color theory, layout, and brand identity using industry-standard tools like Adobe Photoshop and Illustrator.";
      category = "Design";
      publishStatus = #published;
      createdAt = 0;
    });
    courses.add({
      id = 2;
      title = "Digital Marketing";
      description = "Learn SEO, social media marketing, email campaigns, Google Ads, and analytics to grow businesses online with data-driven strategies.";
      category = "Marketing";
      publishStatus = #published;
      createdAt = 0;
    });
    courses.add({
      id = 3;
      title = "Web Development";
      description = "Build modern, responsive websites from scratch using HTML, CSS, JavaScript, React, and Node.js. Cover both front-end and back-end development essentials.";
      category = "Development";
      publishStatus = #published;
      createdAt = 0;
    });
    courses.add({
      id = 4;
      title = "UI/UX Design";
      description = "Design intuitive user interfaces and seamless user experiences using Figma. Cover wireframing, prototyping, usability testing, and design systems.";
      category = "Design";
      publishStatus = #published;
      createdAt = 0;
    });
    {
      courses;
      courseState = { var nextCourseId = 5 };
      enquiries = List.empty<Enquiry>();
      enquiryState = { var nextEnquiryId = 1 };
      // Admin@123 SHA-256 hex: bfb2dd6a3fe00c97f6f85e28f5c7e32c81c6e39c58db98e14b5d6c2e0d1f9a43
      // Frontend will send SHA-256(password) as hex string; store it here
      adminState = {
        var adminEmail = "admin@skiltrix.com";
        var adminPasswordHash = "bfb2dd6a3fe00c97f6f85e28f5c7e32c81c6e39c58db98e14b5d6c2e0d1f9a43";
      };
    };
  };
};
