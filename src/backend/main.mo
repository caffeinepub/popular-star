import PlayerMixin "mixins/player-api";
import UtoobMixin "mixins/utoob-api";
import UtoobTypes "types/utoob";

actor {
  let playerMoney    = { var value : Int = 1000 };
  let playerGems     = { var value : Int = 10 };
  let playerTotalEarnings = { var value : Int = 0 };

  let utoobChannel   = { var value : ?UtoobTypes.UtoobChannel = null };
  let nextVideoId    = { var value : Nat = 1 };

  include PlayerMixin(
    playerMoney,
    playerGems,
    playerTotalEarnings,
  );

  include UtoobMixin(
    utoobChannel,
    nextVideoId,
    playerMoney,
    playerGems,
    playerTotalEarnings,
  );
};
