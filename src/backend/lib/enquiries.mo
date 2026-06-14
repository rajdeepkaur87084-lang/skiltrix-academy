import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/enquiries";

module {
  public func createEnquiry(
    enquiries : List.List<Types.Enquiry>,
    state : { var nextEnquiryId : Nat },
    input : Types.CreateEnquiryInput,
  ) : Types.Enquiry {
    let enquiry : Types.Enquiry = {
      id = state.nextEnquiryId;
      name = input.name;
      email = input.email;
      phone = input.phone;
      courseId = input.courseId;
      message = input.message;
      submittedAt = Time.now();
      isRead = false;
    };
    enquiries.add(enquiry);
    state.nextEnquiryId += 1;
    enquiry
  };

  public func getAllEnquiries(enquiries : List.List<Types.Enquiry>) : [Types.Enquiry] {
    enquiries.toArray()
  };

  public func markEnquiryRead(
    enquiries : List.List<Types.Enquiry>,
    id : Types.EnquiryId,
    isRead : Bool,
  ) : Bool {
    var found = false;
    enquiries.mapInPlace(
      func(e) {
        if (e.id == id) {
          found := true;
          { e with isRead }
        } else { e }
      }
    );
    found
  };

  public func deleteEnquiry(
    enquiries : List.List<Types.Enquiry>,
    id : Types.EnquiryId,
  ) : Bool {
    let sizeBefore = enquiries.size();
    enquiries.retain(func(e) { e.id != id });
    enquiries.size() < sizeBefore
  };
};
