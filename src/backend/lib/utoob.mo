import Types "../types/utoob";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Float "mo:core/Float";

module {
  public type Video = Types.Video;
  public type UtoobChannel = Types.UtoobChannel;
  public type TopChannel = Types.TopChannel;

  // Category-specific view multipliers
  func categoryMultiplier(contentType : Text) : Float {
    if (contentType == "Comedy") { 1.3 }
    else if (contentType == "Dark Comedy") { 1.2 }
    else if (contentType == "Parody") { 1.25 }
    else if (contentType == "Gaming") { 1.15 }
    else if (contentType == "Music") { 1.4 }
    else if (contentType == "Vlog") { 1.1 }
    else if (contentType == "Educational") { 1.2 }
    else { 1.0 };
  };

  func calcViews(contentType : Text, clickbait : Bool, productionHours : Nat) : Int {
    let baseViews : Float = 10000.0;
    // production time 1-24 hours → quality multiplier 1.0 to 2.0
    let clampedHours : Float = if (productionHours < 1) { 1.0 } else if (productionHours > 24) { 24.0 } else { productionHours.toFloat() };
    let qualityMult : Float = 1.0 + (clampedHours - 1.0) / 23.0;
    let clickbaitMult : Float = if (clickbait) { 1.5 } else { 1.0 };
    let catMult : Float = categoryMultiplier(contentType);
    let rawViews = baseViews * qualityMult * clickbaitMult * catMult;
    rawViews.toInt();
  };

  public func newChannel(name : Text, category : Text) : UtoobChannel {
    let samples = sampleVideos(category);
    let initSubs : Int = 1000;
    let subBoost = samples.foldLeft<Video, Int>(0, func(acc, v) { acc + v.views / 1000 });
    {
      name;
      category;
      dateRegistered = 2010;
      subscriberCount = initSubs + subBoost;
      rank = 1;
      uploadSlotsAvailable = 3;
      videos = samples;
      accumulatedRevenue = samples.foldLeft<Video, Int>(0, func(acc, v) { acc + v.sponsorshipRevenue });
    };
  };

  public func sampleVideos(category : Text) : [Video] {
    let titles = ["My First Video", "Daily Vlog #1", "Epic Fails Compilation"];
    Array.tabulate<Video>(3, func(i) {
      let hours : Nat = (i + 1) * 4;
      let views = calcViews(category, false, hours);
      let likes = views * 8 / 100;
      let dislikes = views * 2 / 100;
      let comments = views * 3 / 1000;
      let revenue = views / 1000;
      {
        id = i + 1;
        title = titles[i];
        contentType = category;
        views;
        likes;
        dislikes;
        comments;
        sponsorshipRevenue = revenue;
        clickbait = false;
        productionTimeHours = hours;
        trending = views > 50000;
        uploadTimestamp = 0;
      };
    });
  };

  public func uploadVideo(
    channel : UtoobChannel,
    videoId : Nat,
    title : Text,
    contentType : Text,
    clickbait : Bool,
    productionHours : Nat,
    now : Int,
  ) : UtoobChannel {
    if (channel.uploadSlotsAvailable == 0) {
      Runtime.trap("No upload slots available");
    };
    let views = calcViews(contentType, clickbait, productionHours);
    // likes/dislikes adjusted for clickbait
    let baseLikeRate : Float = 0.08;
    let baseDislikeRate : Float = 0.02;
    let likeRate = if (clickbait) { baseLikeRate - 0.03 } else { baseLikeRate };
    let dislikeRate = if (clickbait) { baseDislikeRate + 0.03 } else { baseDislikeRate };
    let likes = (views.toFloat() * likeRate).toInt();
    let dislikes = (views.toFloat() * dislikeRate).toInt();
    let comments = views * 3 / 1000;
    let sponsorRevenue = views / 1000;
    let subsGained = views / 1000;
    let newVideo : Video = {
      id = videoId;
      title;
      contentType;
      views;
      likes;
      dislikes;
      comments;
      sponsorshipRevenue = sponsorRevenue;
      clickbait;
      productionTimeHours = productionHours;
      trending = views > 50000;
      uploadTimestamp = now;
    };
    let newVideos = channel.videos.concat([newVideo]);
    {
      channel with
      videos = newVideos;
      uploadSlotsAvailable = channel.uploadSlotsAvailable - 1;
      subscriberCount = channel.subscriberCount + subsGained;
      accumulatedRevenue = channel.accumulatedRevenue + sponsorRevenue;
    };
  };

  public func calculateVideoPerformance(video : Video) : Video {
    video;
  };

  public func promoteChannel(channel : UtoobChannel, cost : Int, currentMoney : Int) : (UtoobChannel, Int) {
    if (currentMoney < cost) {
      Runtime.trap("Insufficient funds for promotion");
    };
    (
      { channel with subscriberCount = channel.subscriberCount + 50000 },
      currentMoney - cost,
    );
  };

  public func getShoutout(channel : UtoobChannel, cost : Int, currentGems : Int) : (UtoobChannel, Int) {
    if (currentGems < cost) {
      Runtime.trap("Insufficient gems for shoutout");
    };
    (
      { channel with subscriberCount = channel.subscriberCount + 20000 },
      currentGems - cost,
    );
  };

  public func doGiveaway(channel : UtoobChannel, amount : Int, currentMoney : Int) : (UtoobChannel, Int) {
    if (amount < 1000) {
      Runtime.trap("Giveaway amount must be at least 1000");
    };
    if (currentMoney < amount) {
      Runtime.trap("Insufficient funds for giveaway");
    };
    let subsBoost = amount / 10;
    (
      { channel with subscriberCount = channel.subscriberCount + subsBoost },
      currentMoney - amount,
    );
  };

  public func changeCategory(channel : UtoobChannel, newCategory : Text) : UtoobChannel {
    { channel with category = newCategory };
  };

  public func collectYearlyEarnings(channel : UtoobChannel, currentMoney : Int, currentTotal : Int) : (UtoobChannel, Int, Int) {
    let earned = channel.accumulatedRevenue;
    let newMoney = currentMoney + earned;
    let newTotal = currentTotal + earned;
    (
      { channel with accumulatedRevenue = 0 },
      newMoney,
      newTotal,
    );
  };

  public func participateConvention(channel : UtoobChannel, cost : Int, currentMoney : Int) : (UtoobChannel, Int) {
    if (currentMoney < cost) {
      Runtime.trap("Insufficient funds for convention");
    };
    let size = channel.videos.size();
    // boost views on recent 3 videos by 10000 each
    let boostCount : Nat = if (size >= 3) { 3 } else { size };
    let boostStart : Nat = if (size >= 3) { size - 3 } else { 0 };
    let boosted = Array.tabulate(size, func(i) {
      if (i >= boostStart) {
        let v = channel.videos[i];
        let newViews = v.views + 10000;
        let newRevenue = v.sponsorshipRevenue + 10;
        { v with views = newViews; sponsorshipRevenue = newRevenue; trending = newViews > 50000 }
      } else {
        channel.videos[i]
      }
    });
    // 10 extra revenue per boosted video (10000 views * 0.001)
    let extraRevenue : Int = boostCount * 10;
    (
      { channel with videos = boosted; accumulatedRevenue = channel.accumulatedRevenue + extraRevenue },
      currentMoney - cost,
    );
  };

  public func getTopChannels() : [TopChannel] {
    [
      { name = "ComedyKing";    category = "Comedy";       subscriberCount = 9800000; rank = 1 },
      { name = "GamerZone";     category = "Gaming";       subscriberCount = 8500000; rank = 2 },
      { name = "MusicVibes";    category = "Music";        subscriberCount = 7200000; rank = 3 },
      { name = "DailyVlogger";  category = "Vlog";         subscriberCount = 6100000; rank = 4 },
      { name = "LearnWithUs";   category = "Educational";  subscriberCount = 5400000; rank = 5 },
      { name = "ParodyPro";     category = "Parody";       subscriberCount = 4800000; rank = 6 },
      { name = "DarkHumor";     category = "Dark Comedy";  subscriberCount = 4100000; rank = 7 },
      { name = "TechGuru";      category = "Educational";  subscriberCount = 3500000; rank = 8 },
      { name = "LaughFactory";  category = "Comedy";       subscriberCount = 2900000; rank = 9 },
      { name = "StreamQueen";   category = "Gaming";       subscriberCount = 2200000; rank = 10 },
    ];
  };

  public func updateRanks(channel : UtoobChannel, allChannels : [TopChannel]) : Nat {
    var rank : Nat = 1;
    for (ch in allChannels.values()) {
      if (ch.subscriberCount > channel.subscriberCount) {
        rank += 1;
      };
    };
    rank;
  };
};
