import PlayerTypes "../types/player";
import PlayerLib "../lib/player";

mixin (
  playerMoney : { var value : Int },
  playerGems : { var value : Int },
  playerTotalEarnings : { var value : Int },
) {
  public query func getPlayerProfile() : async PlayerTypes.PlayerProfile {
    PlayerLib.getProfile(playerMoney.value, playerGems.value, playerTotalEarnings.value);
  };
};
