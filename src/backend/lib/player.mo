import Types "../types/player";
import Runtime "mo:core/Runtime";

module {
  public type PlayerProfile = Types.PlayerProfile;

  public func getProfile(
    money : Int,
    gems : Int,
    totalEarnings : Int,
  ) : PlayerProfile {
    { money; gems; totalEarnings };
  };

  public func spendMoney(currentMoney : Int, amount : Int) : Int {
    if (currentMoney < amount) {
      Runtime.trap("Insufficient funds");
    };
    currentMoney - amount;
  };

  public func spendGems(currentGems : Int, amount : Int) : Int {
    if (currentGems < amount) {
      Runtime.trap("Insufficient gems");
    };
    currentGems - amount;
  };

  public func addEarnings(currentMoney : Int, currentTotal : Int, amount : Int) : (Int, Int) {
    (currentMoney + amount, currentTotal + amount);
  };
};
