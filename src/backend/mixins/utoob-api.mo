import UtoobTypes "../types/utoob";
import UtoobLib "../lib/utoob";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

mixin (
  utoobChannel : { var value : ?UtoobTypes.UtoobChannel },
  nextVideoId : { var value : Nat },
  playerMoney : { var value : Int },
  playerGems : { var value : Int },
  playerTotalEarnings : { var value : Int },
) {
  public query func getUtoobChannel() : async ?UtoobTypes.UtoobChannel {
    utoobChannel.value;
  };

  public func createUtoobChannel(name : Text, category : Text) : async UtoobTypes.UtoobChannel {
    switch (utoobChannel.value) {
      case (?_) { Runtime.trap("Channel already exists") };
      case null {
        let ch = UtoobLib.newChannel(name, category);
        utoobChannel.value := ?ch;
        nextVideoId.value := 4; // 3 sample videos used ids 1,2,3
        ch;
      };
    };
  };

  public func uploadVideo(
    title : Text,
    contentType : Text,
    clickbait : Bool,
    productionHours : Nat,
  ) : async UtoobTypes.UtoobChannel {
    let ch = switch (utoobChannel.value) {
      case (?c) { c };
      case null { Runtime.trap("No channel found") };
    };
    let cost : Int = productionHours * 100;
    if (playerMoney.value < cost) {
      Runtime.trap("Insufficient funds for production");
    };
    let videoId = nextVideoId.value;
    let now = Time.now();
    let updated = UtoobLib.uploadVideo(ch, videoId, title, contentType, clickbait, productionHours, now);
    playerMoney.value := playerMoney.value - cost;
    nextVideoId.value := videoId + 1;
    utoobChannel.value := ?updated;
    updated;
  };

  public func promoteChannel() : async UtoobTypes.UtoobChannel {
    let ch = switch (utoobChannel.value) {
      case (?c) { c };
      case null { Runtime.trap("No channel found") };
    };
    let (updated, newMoney) = UtoobLib.promoteChannel(ch, 5000, playerMoney.value);
    playerMoney.value := newMoney;
    utoobChannel.value := ?updated;
    updated;
  };

  public func getShoutout() : async UtoobTypes.UtoobChannel {
    let ch = switch (utoobChannel.value) {
      case (?c) { c };
      case null { Runtime.trap("No channel found") };
    };
    let (updated, newGems) = UtoobLib.getShoutout(ch, 5, playerGems.value);
    playerGems.value := newGems;
    utoobChannel.value := ?updated;
    updated;
  };

  public func doGiveaway(amount : Int) : async UtoobTypes.UtoobChannel {
    let ch = switch (utoobChannel.value) {
      case (?c) { c };
      case null { Runtime.trap("No channel found") };
    };
    let (updated, newMoney) = UtoobLib.doGiveaway(ch, amount, playerMoney.value);
    playerMoney.value := newMoney;
    utoobChannel.value := ?updated;
    updated;
  };

  public func changeCategory(newCategory : Text) : async UtoobTypes.UtoobChannel {
    let ch = switch (utoobChannel.value) {
      case (?c) { c };
      case null { Runtime.trap("No channel found") };
    };
    if (playerMoney.value < 500) {
      Runtime.trap("Insufficient funds to change category");
    };
    playerMoney.value := playerMoney.value - 500;
    let updated = UtoobLib.changeCategory(ch, newCategory);
    utoobChannel.value := ?updated;
    updated;
  };

  public query func getTopChannels() : async [UtoobTypes.TopChannel] {
    UtoobLib.getTopChannels();
  };

  public func collectYearlyEarnings() : async UtoobTypes.UtoobChannel {
    let ch = switch (utoobChannel.value) {
      case (?c) { c };
      case null { Runtime.trap("No channel found") };
    };
    let (updated, newMoney, newTotal) = UtoobLib.collectYearlyEarnings(ch, playerMoney.value, playerTotalEarnings.value);
    playerMoney.value := newMoney;
    playerTotalEarnings.value := newTotal;
    utoobChannel.value := ?updated;
    updated;
  };

  public func participateConvention() : async UtoobTypes.UtoobChannel {
    let ch = switch (utoobChannel.value) {
      case (?c) { c };
      case null { Runtime.trap("No channel found") };
    };
    let (updated, newMoney) = UtoobLib.participateConvention(ch, 2000, playerMoney.value);
    playerMoney.value := newMoney;
    utoobChannel.value := ?updated;
    updated;
  };

  public func deleteUtoobChannel() : async () {
    utoobChannel.value := null;
  };
};
