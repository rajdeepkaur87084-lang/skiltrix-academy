import AdminLib "../lib/admin";
import EnquiriesLib "../lib/enquiries";
import List "mo:core/List";
import CommonTypes "../types/common";
import EnquiryTypes "../types/enquiries";

mixin (
  enquiries : List.List<EnquiryTypes.Enquiry>,
  enquiryState : { var nextEnquiryId : Nat },
  adminState : { var adminEmail : Text; var adminPasswordHash : Text },
) {
  public func createEnquiry(
    input : EnquiryTypes.CreateEnquiryInput
  ) : async { #ok : EnquiryTypes.Enquiry; #err : CommonTypes.ApiError } {
    let enquiry = EnquiriesLib.createEnquiry(enquiries, enquiryState, input);
    #ok(enquiry)
  };

  public shared func adminGetAllEnquiries(
    token : Text
  ) : async { #ok : [EnquiryTypes.Enquiry]; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    #ok(EnquiriesLib.getAllEnquiries(enquiries))
  };

  public shared func adminMarkEnquiryRead(
    token : Text,
    id : EnquiryTypes.EnquiryId,
    isRead : Bool,
  ) : async { #ok; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    if (EnquiriesLib.markEnquiryRead(enquiries, id, isRead)) {
      #ok
    } else {
      #err(#notFound("Enquiry not found"))
    }
  };

  public shared func adminDeleteEnquiry(
    token : Text,
    id : EnquiryTypes.EnquiryId,
  ) : async { #ok; #err : CommonTypes.ApiError } {
    if (not AdminLib.validateToken(adminState, token)) {
      return #err(#unauthorized("Invalid session token"));
    };
    if (EnquiriesLib.deleteEnquiry(enquiries, id)) {
      #ok
    } else {
      #err(#notFound("Enquiry not found"))
    }
  };
};
