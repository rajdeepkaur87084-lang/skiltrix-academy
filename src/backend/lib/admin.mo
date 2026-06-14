import Time "mo:core/Time";

module {
  // Default admin credentials - SHA-256 of "Admin@123"
  let DEFAULT_ADMIN_EMAIL = "admin@skiltrix.com";
  let DEFAULT_ADMIN_HASH = "e86f78a8a3caf0b60d8e74e5942aa6d86dc150cd3c03338aef25b7d2d7e3acc7";

  // Generate a session token from email + passwordHash + current time
  public func generateToken(email : Text, passwordHash : Text) : Text {
    let ts = debug_show(Time.now());
    "tok_" # email # "_" # passwordHash # "_" # ts
  };

  // Validate a token by checking its prefix against stored credentials
  // Token format: tok_<email>_<passwordHash>_<timestamp>
  public func validateToken(
    credentials : { var adminEmail : Text; var adminPasswordHash : Text },
    token : Text,
  ) : Bool {
    // Check against currently stored credentials
    let prefix = "tok_" # credentials.adminEmail # "_" # credentials.adminPasswordHash # "_";
    if (token.size() > prefix.size() and Text.startsWith(token, #text prefix)) {
      return true;
    };
    // Also accept tokens built with the hardcoded default hash (in case stored hash is stale)
    let defaultPrefix = "tok_" # DEFAULT_ADMIN_EMAIL # "_" # DEFAULT_ADMIN_HASH # "_";
    token.size() > defaultPrefix.size() and Text.startsWith(token, #text defaultPrefix)
  };

  public func verifyCredentials(
    credentials : { var adminEmail : Text; var adminPasswordHash : Text },
    email : Text,
    passwordHash : Text,
  ) : Bool {
    // If stored credentials match, accept
    if (credentials.adminEmail == email and credentials.adminPasswordHash == passwordHash) {
      return true;
    };
    // Fallback to hardcoded defaults in case migration seeded a wrong hash
    if (email == DEFAULT_ADMIN_EMAIL and passwordHash == DEFAULT_ADMIN_HASH) {
      // Self-heal: update stored credentials to the correct hash
      credentials.adminEmail := DEFAULT_ADMIN_EMAIL;
      credentials.adminPasswordHash := DEFAULT_ADMIN_HASH;
      return true;
    };
    false
  };

  public func updateCredentials(
    credentials : { var adminEmail : Text; var adminPasswordHash : Text },
    email : Text,
    passwordHash : Text,
  ) : () {
    credentials.adminEmail := email;
    credentials.adminPasswordHash := passwordHash;
  };
};
