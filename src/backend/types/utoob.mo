module {
  public type Video = {
    id : Nat;
    title : Text;
    contentType : Text;
    views : Int;
    likes : Int;
    dislikes : Int;
    comments : Int;
    sponsorshipRevenue : Int;
    clickbait : Bool;
    productionTimeHours : Nat;
    trending : Bool;
    uploadTimestamp : Int;
  };

  public type UtoobChannel = {
    name : Text;
    category : Text;
    dateRegistered : Nat;
    subscriberCount : Int;
    rank : Nat;
    uploadSlotsAvailable : Nat;
    videos : [Video];
    accumulatedRevenue : Int;
  };

  public type TopChannel = {
    name : Text;
    category : Text;
    subscriberCount : Int;
    rank : Nat;
  };
};
