module {
  public type Timestamp = Int;

  public type PublishStatus = {
    #draft;
    #published;
  };

  public type ApiError = {
    #notFound : Text;
    #unauthorized : Text;
    #validationError : Text;
  };
};
