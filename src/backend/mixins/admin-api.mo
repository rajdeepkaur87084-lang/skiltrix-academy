import AdminLib "../lib/admin";
import CommonTypes "../types/common";

mixin (adminState : { var adminEmail : Text; var adminPasswordHash : Text }) {
  public shared func adminLogin(
    email : Text,
    passwordHash : Text,
  ) : async { #ok : Text; #err : CommonTypes.ApiError } {
    if (AdminLib.verifyCredentials(adminState, email, passwordHash)) {
      let token = AdminLib.generateToken(email, passwordHash);
      #ok(token)
    } else {
      #err(#unauthorized("Invalid email or password"))
    }
  };

  public shared func adminValidateToken(
    token : Text,
  ) : async { #ok; #err : CommonTypes.ApiError } {
    if (AdminLib.validateToken(adminState, token)) {
      #ok
    } else {
      #err(#unauthorized("Invalid or expired session token"))
    }
  };
};
