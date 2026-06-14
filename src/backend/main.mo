import MixinViews "mo:caffeineai-data-viewer/MixinViews";
import List "mo:core/List";
import CourseTypes "types/courses";
import EnquiryTypes "types/enquiries";
import CoursesMixin "mixins/courses-api";
import EnquiriesMixin "mixins/enquiries-api";
import AdminMixin "mixins/admin-api";

actor {
  let courses : List.List<CourseTypes.Course>;
  let courseState : { var nextCourseId : Nat };
  let enquiries : List.List<EnquiryTypes.Enquiry>;
  let enquiryState : { var nextEnquiryId : Nat };
  let adminState : { var adminEmail : Text; var adminPasswordHash : Text };

  include MixinViews();
  include CoursesMixin(courses, courseState, adminState);
  include EnquiriesMixin(enquiries, enquiryState, adminState);
  include AdminMixin(adminState);
};

