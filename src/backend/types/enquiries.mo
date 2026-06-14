import Common "common";

module {
  public type EnquiryId = Nat;

  public type Enquiry = {
    id : EnquiryId;
    name : Text;
    email : Text;
    phone : Text;
    courseId : ?Nat;
    message : Text;
    submittedAt : Common.Timestamp;
    isRead : Bool;
  };

  public type CreateEnquiryInput = {
    name : Text;
    email : Text;
    phone : Text;
    courseId : ?Nat;
    message : Text;
  };
};
