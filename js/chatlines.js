// The fake chat's words for streamer mode. Every line and name here is invented for fun.
// Each pool is written one message per line. {set}, {name}, {price}, {diff}, {cost},
// {value}, {slot}, {level}, {since}, {goal}, {user}, {viewers} and {packs} are filled in
// when a message is sent; a message whose blanks can't be filled is skipped.

const lines = (block) => block.split('\n').map((s) => s.trim()).filter(Boolean);

export const L = {
  hello: lines(`
    stream is live!!
    hiii
    first
    we are SO back
    pack opening stream lets gooo
    got here just in time
    hi chat hi streamer
    hello from the lunch break
    just got the notification
    the ritual begins
    evening chat
    morning chat, it is morning somewhere
    who is ready to lose money with me
    I brought snacks
    i set an alarm for this
    hiiii everyone
    the wrapper smell is already coming through the screen
    present
    here for the rips
    did I miss anything
    good to see the regulars
    sitting down for this one
    chat assemble
    hi from across the ocean
    I told my whole group chat to come
    back for another session, I have no self control
    late but here
    tuned in from the bus
    lets get some cardboard
    hello again friends
    my favorite stream is on
    chat what did I miss
    the 1993 vibes are immaculate
    hi I am new here
    welcome new people
    let the cardboard flow
    I put my phone on do not disturb for this
    hello hello hello
    here before the big hit
    clocked out early for this
  `),
  idle: lines(`
    chat is lively today
    chat is this real
    hydrate
    the smell of 1993 cardboard
    w stream
    who else is here from the clip
    pls be a lotus
    sleeve everything
    streamer is going to pull a land
    my wallet hurts just watching
    imagine buying these at a corner store in 1993
    lurking
    this is my therapy
    chat be nice
    slow roll it
    hi from the night shift
    how is this legal
    I can hear the wrapper through my screen
    one more pack
    do it for the binder
    notifications on for this
    this is better than tv
    certified cardboard moment
    my cat is watching too
    the background music is a vibe
    stretch break anyone
    has anyone here actually played with these
    my first deck was all Revised
    who remembers the rulebook pictures
    I traded my lunch for a Shivan Dragon once
    my uncle had a box of these in the attic
    chat what is the best common in Alpha
    Lightning Bolt is the best common, no debate
    Dark Ritual is the real best common
    Swords to Plowshares fans where you at
    the art on these old cards is unmatched
    nothing beats the old frames
    the borders on Alpha are so round
    Alpha corners are rounder than Beta, fun fact
    the print sheets decide everything
    every pack has its own little story
    i wonder how many of these are left sealed
    imagine opening these as a kid
    my hands are sweating and it is not even my pack
    hold the pack like a newborn
    gentle with the wrapper
    chat do we sleeve the commons
    sleeve the commons, respect the commons
    toploaders on standby
    penny sleeves ready
    I would frame the wrapper too
    keep the wrapper, trust
    streamer has steady hands
    this chat is so wholesome
    best community on the internet
    I come here to relax
    this is my comfort stream
    i have been here since the first pack
    what number pack is this
    how many packs tonight
    chat guess the rare
    guessing Shivan Dragon
    guessing Serra Angel
    guessing a land in the rare slot
    I predict pain
    I predict greatness
    calling it, big hit incoming
    calling it, bulk rare incoming
    my gut says this one is good
    my gut has never been right
    reminder to drink water
    reminder to take breaks
    posture check
    everyone fix your posture
    mods are asleep, post lands
    mods are awake, behave
    i love this chat
    chat is cooking today
    the energy in here
    the vibes are immaculate
    what a time to be alive
    cardboard is the best hobby
    who else collects the old stuff
    my binder is half Revised lands
    I only collect Plains
    proud Island collector
    Swamp gang
    Mountain gang rise up
    Forest people where are you
    Plains supremacy
    Island supremacy
    no one talks about how good the Revised art looks in person
    Unlimited white borders are underrated
    Beta is just Alpha with better corners
    Alpha is history in a wrapper
    i could watch this all day
    my boss thinks I am working
    watching this instead of studying
    this is my reward for finishing my chores
    pack math does not apply to fun
    the odds are not real if you believe
    manifesting a Lotus
    manifesting a Mox
    manifesting a dual land
    manifesting anything but a Swamp
    the shuffle gods are watching
    i heard rares hide in the back
    rares are always last, that is the rule
    the anticipation is the best part
    open slower, I need the suspense
    open faster, I need the dopamine
    both speeds are correct
    I am here for the commentary
    streamer narrate the pack
    I love the little tear sound
    the tear animation is so satisfying
    those ragged rips are art
    best rip in the business
    chat rate the rip
    rip was a 9 out of 10
    perfect tear honestly
    did everyone see that
    this chat moves fast
    I can not keep up with chat
    chat slow down I can not read
    hello to everyone reading this
    shout out to the lurkers
    lurkers unite
    one day I will open one of these myself
    saving up for a pack
    my savings account just whispered no
    i will live through the stream
    this stream is cheaper than opening myself
    vicarious pack opening is the best kind
    ok one more and then I sleep
    I said that three packs ago
    sleep is for people without packs
    it is 3am here and I regret nothing
    my tea went cold
    my coffee went cold
    pizza break when
    chat what are we eating
    I am eating cereal over here
    eating noodles and watching cardboard
    happy friday chat
    is it friday? it feels like friday
    every day is pack day
    pack day best day
    the collection grows
    how big is the binder now
    binder tour after the stream
    show us the binder later
    please do a binder tour
    I want to see the full set someday
    completing Alpha is the dream
    the grail hunt keeps me going
    the {set} wrapper is beautiful
    {set} gang
    {set} supremacy
    {set} packs hit different
    nothing like a {set} pack
    {set} is my favorite set
    I would open {set} all day
    {viewers} people watching cardboard together
    {viewers} of us and not one Lotus yet
    shout out to all {viewers} of you
    {packs} packs so far, what a session
    pack {packs} and the energy is still high
    @{user} hi friend
    @{user} welcome back
    @{user} good to see you
    @{user} you said that last time
    @{user} agreed
    @{user} hard agree
    @{user} no way, you think so?
    @{user} big if true
    @{user} the optimism, I love it
    @{user} calm down it is just cardboard
    @{user} it is never just cardboard
    @{user} you are so right
    @{user} save me a seat
    @{user} we have been here for hours
    @{user} that is the spirit
    @{user} drink some water
    @{user} you again lol
    who invited {user}
    {user} is the real MVP of this chat
    {user} never misses a stream
    {user} called the last hit
    {user} predicted a Swamp last time and was right
    chat is my second family
    so cozy in here
    I just like watching people be happy about cardboard
    this is pure joy
    happy noises
    clapping from my couch
    my neighbors heard me yell earlier
    my dog barked at the last hit
    my roommate thinks I am losing it
    explained this stream to my parents, they are confused
    my grandma played Magic in 1994, true story
    my grandparents had Revised starters
    first time catching this live
    this is appointment viewing
    i cleared my evening for this
    the chat is my favorite part
    the effects are so good
    the confetti never gets old
    chat are we ready
    I am ready
    born ready
    ready since 1993
    the hype is building
    I can feel it
    something big is coming
    trust the process
    trust the print sheets
    the sheets know
    every common is someone's favorite
    commons are the backbone of the game
    uncommons deserve love too
    shout out to uncommons
    the middle child of rarity
    rare slot is the only slot that matters (respectfully)
    all slots matter
    every card has a story
    old cards just feel different
    the card stock back then was so thick
    the black borders are so classy
    gold borders are fake, these are real
    the white borders look so clean
    the backs are timeless
    same card back since 1993
    nothing changes the card back
    the card back is iconic
    respect the card back
    chat what is your favorite old card art
    Sengir Vampire art lives rent free in my head
    Hypnotic Specter art is haunting
    the Serra Angel art is so pretty
    Shivan Dragon is the poster child
    Juggernaut is so goofy and I love it
    Lord of Atlantis is a vibe
    Llanowar Elves art is comfy
    Giant Growth art is the best common art
    Counterspell art is just two hands, iconic
    Dark Ritual art is so moody
    nobody appreciates Scathe Zombies enough
    justice for Scathe Zombies
    Mons's Goblin Raiders deserve respect
    Grizzly Bears is the most famous creature ever
    Grizzly Bears supremacy
    I want a Grizzly Bears pull
    if we pull Grizzly Bears I am clipping it
    bring back Grizzly Bears
  `),
  open: lines(`
    OPEN IT
    no way we are opening {set}
    here we go chat
    {set}?? at this price??
    the wrapper alone costs more than my car
    rip it rip it rip it
    slow roll pls
    chat pray
    GOOD LUCK
    {set} pack lets go
    a real {set} pack
    this is history
    this pack is older than me
    this pack is older than my parents' car
    hands steady
    deep breaths everyone
    rare rare rare rare
    lotus please
    no lands please
    please be kind, pack
    the pack is looking at me
    the pack knows
    tension
    the anticipation is unreal
    I can not breathe
    chat hold my hand
    holding hands with chat
    {cost} on the line
    {cost} for a pack, no pressure
    worth every cent
    it is an investment
    it is not about money, it is about the ritual
    for the culture
    for the binder
    for the grail
    send it
    full send
    let it rip
    alright here we go again
    pack number {packs}
    here we go, pack {packs}
    let the pack decide
    the pack decides our fate
    fate is sealed in foil
    chat, everyone say good luck
    good luck good luck good luck
    gl
    gl hf
    luck incoming
    luck sent
    sending luck from here
    sending all my luck
    take my luck, I do not need it
    this one feels different
    this one is the one
    big pack energy
    I have a good feeling
    I have a bad feeling
    I have no feelings, only hope
  `),
  openBox: lines(`
    A WHOLE {set} BOX
    no way, a full box
    chat they bought the box
    the box is worth more than my house
    36 packs of pure stress
    BOX STREAM BOX STREAM
    {cost} box, chat I am sweating
    a sealed {set} box on stream
    this is a museum piece
    break the seal, carefully
    the shrink wrap is shining
    I need to sit down
    my heart can not take a box
    box rips are the best rips
    36 chances at glory
    36 chances at pain
    the binder is going to be so full
    how many rares do we think
    36 rares, chat
    at least one Lotus in there right
    statistically there is a power card in there
    trust the math
    the math says pain, the heart says Lotus
    box break mode activated
    clearing my whole evening
    we are going to be here a while
    snacks ready for the box
    I bought popcorn for this
    this is the main event
    main event energy
    clip the seal opening
    witnessing history
    I will tell my grandkids about this box
    this box is legendary already
    box box box box
    BOX!!!
    the absolute audacity of opening a whole box
    my jaw just dropped
    chat we eat good tonight
    hype hype hype
  `),
  rip: lines(`
    ITS HAPPENING
    careful with the rip!!
    here we gooo
    the sound of that tear
    my heart
    OMG OMG
    I cannot watch
    THE RIP
    clean rip
    beautiful tear
    surgeon hands
    gentle gentle gentle
    aaaaa
    oh no oh no oh no
    peek peek peek
    let me see
    show us
    SHOW US
    cards incoming
    first card first card
    here come the commons
    commons first, rare last, the old ways
    the anticipation
    I am covering my eyes
    peeking through my fingers
    eyes open, heart closed
    no turning back now
    the seal is broken
    seal broken!!
    WE ARE IN
    we are in the pack
    inside the pack, chat
    loud rip
    that rip echoed
    I felt that rip
    rip quality 10/10
    best rip yet
    perfect tear line
    look at that ragged edge
    ripped like a pro
    flawless
    chef's kiss on that tear
    I could hear it from here
    my ears thank you
    ASMR pack stream when
    the foil crinkle
    the crinkle!!
    wrapper flew
    RIP!!!
    rip city
  `),
  land: lines(`
    land.
    LAND GO
    another land lol
    basic land enjoyer
    that is a land
    land, nice, very rare
    next
    a land appears
    the land arrives
    certified land moment
    land #{packs} of the night
    we collect lands now
    land in the binder, I guess
    mana for days
    at least it taps for mana
    tap it for mana, move on
    useful in every deck
    actually useful
    I love lands (lying)
    I genuinely love lands
    lands are the real MVPs
    no deck works without lands
    lands are underrated
    landed a land
    the land of lands
    LAND LAND LAND
    land again??
    who printed so many lands
    the sheets are full of lands
    land count rising
    the binder needs lands too
    land art is pretty though
    the Island art is gorgeous
    the Swamp art is so moody
    the Mountain art is majestic
    the Forest art is comfy
    the Plains art is peaceful
    a classic land
    old lands look so good
    lands from 1993 hit different
    vintage land
    retro land, vintage vibes
    I would play that land
    land drop for the turn
    turn one, land, go
    land, go, pass
    gg go next
    land tax
    the land slot strikes again
    one more land and I riot
    calm, it is just a land
    peaceful land
    serene land moment
    a land of opportunity
    this land is your land
    land ho
    landing gear deployed
    the landening
    the land collection grows
    full art lands when (wrong decade)
  `),
  landSlot: lines(`
    A LAND IN THE {slot} SLOT
    a basic as the {slot} LMAO
    the {slot} slot was a LAND
    print sheets said no
    that slot was robbed
    ROBBED
    the {slot} slot betrayed us
    who put a land there
    a basic land, in the {slot} slot, on stream
    you can not make this up
    this is why the print sheets matter
    the sheets are cruel
    the sheets giveth and the sheets taketh away
    land in the {slot} slot is a rite of passage
    welcome to old school packs
    1993 packs be like
    the classic old pack experience
    chat I am crying
    F for the {slot} slot
    rest in peace {slot} slot
    a moment of silence for the {slot} slot
    LMAOOOO
    HAHAHA
    that is so funny
    can not stop laughing
    legendary pain
    that is going in the highlights
    clip it for the blooper reel
    blooper reel material
    pain, but funny pain
  `),
  filler: lines(`
    next
    ok
    filler
    skip
    mid
    cute
    that one is fine
    I like the art on that one
    sleeve it anyway
    keep going
    common moment
    seen it
    nice art though
    decent
    playable
    I played that card in high school
    that was in my first deck
    nostalgia
    nostalgia hit
    I remember that card
    classic
    classic common
    old friend
    hello old friend
    respect
    solid
    meh
    eh
    fine
    sure
    okay okay
    I would play it
    kitchen table staple
    kitchen table legend
    a true kitchen table card
    the art carries
    the flavor text is great
    read the flavor text
    the flavor text on that one is gold
    so old school
    timeless
    simple times
    no rules text like that anymore
    keep it moving
    swipe
    onward
    next card please
    show us the rest
    any rares yet
    waiting for the rare
    rare is last, patience
    patience chat
    the slow build
    build up to the rare
    still building
    the commons are warming up
    common, but our common
    every card counts
    binder filler, but binder
    it goes in the binder
    binder fodder
    complete the set one common at a time
    one step closer to the full set
    progress
    the set grows
    a new one for the collection maybe
    is that a new one
    new to the binder?
    duplicate?
    dupe probably
    I have like ten of those
    I would trade for that
    trade bait
    trading fodder
    cool
    neat
    interesting
    huh
    alright
    fair enough
    noted
    acknowledged
    ok next next next
    pass
    pass the cards
    keep flipping
    flip flip flip
    is it rare time yet
    not rare time yet
    soon
    very soon
    almost there
    getting closer
    the good stuff is near
    patience pays
    zzz
    ok wake me up for the rare
    still here, still watching
    staring intently
    eyes on the cards
    I see it
    I saw that
    wait go back
    nevermind
    that art though
    love that one honestly
    underrated card
    overrated card
    fight me, that card is great
    that card is so weird
    what does that card even do
    I need to read that
    zoom in
    let me read it
    so many words for 1993
    pure vibes card
    a card for sure
  `),
  rulebook: lines(`
    THE RULEBOOK
    rulebook pull, very rare
    read it on stream
    best card in the deck honestly
    rulebook is the real hit
    the rulebook!!
    read us a page
    page one please
    I learned to play from that book
    the illustrations in that book
    a historical document
    rulebook ASMR
    keep the rulebook pristine
    rulebook collectors rise up
    the true grail
    rulebook in mint condition
    the cover art is iconic
    I still have my old rulebook
    read the part about the stack
    there is no stack in there lol
    simpler times
    rulebook lore
    knowledge is power
    the most powerful card is knowledge
    study time
    the rulebook was my bedtime story
    rulebook speedrun
    rulebook supremacy
    honorable mention: the rulebook
    gold star for the rulebook
  `),
  good: lines(`
    ooh
    that is a nice one
    {name}!!
    W
    sleeve that
    {price} card lets go
    GOOD PULL
    not bad at all
    into the toploader
    chat that is money
    {name}, nice
    nice nice nice
    nice
    oh that is pretty
    {price}? not bad
    {price} pull
    good stuff
    that is a keeper
    keeper
    hold that one carefully
    careful with that one
    sleeve it immediately
    that is going in the front of the binder
    binder showcase
    pretty sweet
    sweet
    sweet pull
    oh nice
    oooh
    oooooh
    that is good
    that is really good
    good card
    great card
    I want that one
    trade you for it
    jealous
    I am jealous
    W pull
    W card
    small W
    medium W
    respectable
    very respectable
    a solid hit
    solid hit
    {name} is so good
    {name} is underrated
    I love {name}
    {name} enjoyers rise up
    {name} gang
    there it is
    THERE it is
    now we are talking
    now we are cooking
    cooking
    the pack is cooking
    heating up
    getting warmer
    warm
    that is a {price} card in the binder
    {price} in cardboard
    {price} just like that
    profit card
    money card
    green card, green numbers
    helps the P&L
    the P&L thanks you
    the ticker likes that
    up we go
    chat it is getting good
    oh we are so back
    OK OK OK
    yes
    YES
    yesss
    very nice
    clean
    beautiful card
    gorgeous
  `),
  big: lines(`
    NO WAY
    {name}!!!!!
    CLIP IT
    HOLY
    chat we are rich
    SLEEVE IT SLEEVE IT
    the hands are shaking
    {price} OMG
    I am literally crying
    GG
    mods pin this
    TOPLOADER NOW
    SCREAMING
    LETS GOOOOO
    I KNEW IT
    HUGE
    my jaw is on the floor
    BIG HIT BIG HIT
    do not touch it with your bare hands
    insane pull
    GRADE IT
    WHAT
    WHAT WHAT WHAT
    NO SHOT
    ARE YOU KIDDING
    UNREAL
    INSANE
    THIS IS INSANE
    I AM SHAKING
    MY HEART
    I CAN NOT BREATHE
    STOP
    STOP IT
    {name}!!! ON STREAM!!!
    {name} ON STREAM
    {price} CARD
    {price} IN ONE CARD
    THAT IS A {price} CARD
    CHAT DID YOU SEE THAT
    DID EVERYONE SEE THAT
    I SAW IT
    WE ALL SAW IT
    WITNESSED
    I WAS HERE
    HISTORY
    HISTORIC
    LEGENDARY
    ABSOLUTELY LEGENDARY
    GOAT PULL
    PULL OF THE YEAR
    PULL OF THE CENTURY
    HIT OF THE NIGHT
    HIGHLIGHT REEL
    THIS IS THE CLIP
    CLIP CLIP CLIP
    SOMEONE CLIP THAT
    CLIPPED
    I CLIPPED IT
    SCREENSHOT
    SCREENSHOTTED
    FRAMED FOREVER
    FRAME IT
    PUT IT IN A SAFE
    CALL THE BANK
    CALL THE GRADING COMPANY
    SLAB IT
    SLAB SLAB SLAB
    TOPLOADER TOPLOADER
    PENNY SLEEVE FIRST
    SLEEVE THEN TOPLOADER
    DO NOT DROP IT
    DO NOT SNEEZE
    NOBODY MOVE
    EVERYONE FREEZE
    HOLD IT UP
    SHOW THE CAMERA
    ZOOM IN
    LET ME SEE IT
    LOOK AT IT
    LOOK AT THAT
    LOOOOOK
    GORGEOUS
    BEAUTIFUL
    IT IS BEAUTIFUL
    I AM IN LOVE
    MARRY THE CARD
    I WOULD DIE FOR THAT CARD
    I WOULD TRADE MY CAR FOR THAT
    I WOULD TRADE MY CAT (I WOULD NOT)
    THE PACK PAID OFF
    THE PACK DELIVERED
    THE PACK WAS BLESSED
    BLESSED PACK
    BLESSED STREAM
    THE PRINT SHEETS LOVE YOU
    THE SHUFFLE GODS SMILED
    LUCK STAT MAXED
    RNG GODS
    RIGGED (POSITIVE)
    RIGGED IN OUR FAVOR
    WE WIN
    WE WON
    CHAT WON
    WE ARE SO BACK
    NEVER LEAVING
    BEST STREAM EVER
    BEST NIGHT EVER
    TELL YOUR FRIENDS
    TELLING MY MOM
    TEXTING EVERYONE I KNOW
    MY PHONE IS BLOWING UP
    LETS GOOOOOOOOO
    W W W W W
    WWWWW
    W STREAM
    W PULL
    GIGA W
    MEGA W
    ULTRA W
    A NEW RECORD
  `),
  bad: lines(`
    boo
    BOOOO
    unlucky
    {name} lol
    bulk rare
    rip
    worst rare in the set
    refund
    booooooo
    that rare is a coaster
    L rare
    chat we tried
    pain
    {name}?? really??
    {name} again
    not {name}
    oh no, {name}
    {name} is a coaster
    {name} is a bookmark now
    the rare slot gave us {name}
    {name} jumpscare
    {price} rare lmao
    a {price} rare in a {cost} pack
    {price} for the rare slot, oof
    BOOOOOOOOO
    boo this rare
    booing respectfully
    gentle boo
    loud boo
    the boo was earned
    boo but with love
    tomato throwing emote
    throwing tomatoes
    I throw my shoe
    who printed this
    the rare slot is broken
    the rare slot needs a refund
    customer service please
    I would like to speak to the print sheet manager
    the print sheets hate us
    the sheets are rigged
    rigged
    RIGGED
    rigged (negative)
    unlucky unlucky unlucky
    that is a bulk rare if I have ever seen one
    bulk bin
    straight to the bulk box
    trade bin immediately
    use it as a coaster
    put a mug on it
    bookmark material
    it holds doors open
    it is a beautiful coaster though
    at least the art is nice
    the art is... fine
    sad trombone
    womp womp
    womp
    F
    F in the chat
    FFFFF
    L
    big L
    medium L
    certified L
    that rare tried its best
    it is not the card's fault
    every rare is loved by someone
    {name} needs a hug
    someone hug {name}
    I will take it off your hands for free
    we move
    we move on
    next pack will be better
    the next one, trust
    it can only go up from here
    rock bottom rare
    the floor
    floor rare
    the absolute floor
    nooooo
  `),
  win: lines(`
    PROFIT
    W PACK
    up {diff}
    streamer won??
    do another one
    printing money
    the pack paid for itself
    GREEN NUMBERS
    up {diff} on one pack
    the house lost for once
    beat the odds
    we beat the house
    PROFIT PROFIT PROFIT
    {value} out of a {cost} pack
    {value} worth of cardboard
    it paid off
    investing works
    told you it was an investment
    financial genius
    financial advisors hate this one trick
    tax season is going to be weird
    green across the board
    green day
    the ticker is green
    the graph goes up
    line goes up
    stonks
    up only
    win streak starts now
    winners circle
    victory lap
    take the money and run
    quit while ahead
    never quit while ahead
    run it back
    again again again
    double or nothing
    go again while lucky
    luck is hot, open another
    the pack gods are generous today
    W W W
    big W
    GG EZ
    easy money
    making it look easy
    it was never in doubt
    we never doubted
    I doubted a little
    I was nervous but we did it
    this is the way
    celebration time
    confetti time
    party in the chat
    dancing in my chair
    chair dance
    victory dance
    happy dance
    cheers to that
    everyone grab a drink, water counts
  `),
  smallLoss: lines(`
    close enough
    it is about the experience
    small L
    down {diff}, could be worse
    cardboard is cardboard
    the next one is the one
    almost broke even
    so close
    basically even
    rounding error
    a small fee for joy
    worth it for the fun
    entertainment costs money
    cheaper than a concert
    cheaper than therapy
    the fun was free, the cards were not
    down {diff}, we live
    not bad, not great
    middle of the road
    a solid meh
    could have been a lot worse
    we take those
    respectable loss
    good loss
    a dignified loss
    tiny L
    microscopic L
    barely a dent
    a scratch on the wallet
    flesh wound
    it is just a flesh wound
    keep the faith
    stay strong
    onward and upward
    next pack redemption
    redemption arc incoming
    the comeback starts now
    shake it off
    deep breath, next pack
    we keep going
    on to the next
    no regrets
    zero regrets
    one regret maybe
    okay maybe two regrets
    the binder still grew
    new cards are new cards
    the collection wins every time
    collection over profit
    for the love of the game
  `),
  bigLoss: lines(`
    LMAOOO
    down {diff}
    the wallet just left the stream
    chat the streamer is not okay
    paid {cost} for {value} of cardboard
    the house always wins
    just one more pack
    it is an investment, trust
    F
    F in the chat
    that pack was a robbery
    {diff} for the vibes
    HAHAHAHA
    I am crying laughing
    look at that face
    emotional damage
    and they would do it again
    {cost} pack, {value} of cards LMAO
    down {diff} in one pack
    the math is not mathing
    accountant has left the chat
    the bank called
    the bank is calling
    your bank is typing...
    card declined (joking)
    budget? what budget
    the budget is in shambles
    financially devastated, emotionally thriving
    financial ruin speedrun
    speedrun to bankruptcy
    any% wallet death
    new world record loss
    that is going on the loss reel
    the loss reel grows
    ouch
    OUCH
    oof
    OOF
    that hurt to watch
    I felt that in my soul
    my wallet flinched and it is not even mine
    pain
    PAIN
    pure pain
    painful
    I need to lie down
    someone get them a blanket
    group hug
    sending hugs
    hugs for the streamer
    comfort zone activated
    it is okay, chat is here
    we still love you
    still the best stream
    loss but make it content
    content is content
    the loss is the content
    peak entertainment
    this is why I watch
    I came for this
    I live for this
    LMAO
    LMAOOOOOO
    HAHAHA
    hahahahaha
    I can not stop laughing
    tears in my eyes
    wheezing
    I am wheezing
    help I am wheezing
    dying of laughter
    rolling on the floor
    the face says it all
    the silence says it all
    deafening silence
    you could hear a pin drop
    the cardboard tax
    the ritual demands sacrifice
    sacrifice accepted
    tribute paid to the print sheets
    the sheets have been fed
    the pack ate
    the pack won this round
    pack 1, streamer 0
    the pack gods are laughing too
    the pack gods are hungry tonight
    it was never about the money
    it was a little about the money
    worth it for the clip
    worth it for the memes
    meme pack
    legendary loss
    historic loss
    that is a museum loss
    frame the loss
    write that down
    this is fine
    everything is fine
    totally fine
    we are fine
    I am fine
    I am not fine
    no thoughts, just loss
    chat, it is just money
    money comes back, memories last
    therapy fund time
    starting a fund for the streamer
    pack fund donations open (joking)
    passing the hat
    tip jar is open
    the binder still loves you
    one more to win it back
    win it back next pack
    double down
    surely the next one
    that is how they get you
    classic
    every single time
  `),
  newLow: lines(`
    NEW LOW
    chart only goes down
    the graph is a ski slope
    stonks
    buy the dip, open another
    new low unlocked
    achievement unlocked: new low
    the floor has a basement
    the basement has a basement
    digging deeper
    to the center of the earth
    we found a new bottom
    rock bottom has a trapdoor
    lowest point of the stream
    the ticker is crying
    the ticker needs a hug
    red red red
    all red
    sea of red
    the line goes down
    down only
    the sad trombone plays for us
    sad trombone hours
    play the trombone
    trombone squad
    womp womp womp
    record low
    personal worst
    new personal worst
    historic low
    the low that will be remembered
    chat remember this moment
    we will laugh about this later
    we are laughing about it now
    the graph looks like a slide
    wheee down the slide
    skiing down the chart
    that chart is a waterfall
    bungee jump chart
    free fall
  `),
  grail: lines(`
    THE GRAIL
    {name}!!!!!!!!
    THEY ACTUALLY DID IT
    after {since} packs
    I AM SHAKING
    HISTORY
    CLIP CLIP CLIP
    framed forever
    grail hunt is OVER
    I was here
    THE GRAIL THE GRAIL THE GRAIL
    {name} FOUND
    WE FOUND {name}
    THE HUNT IS OVER
    {since} PACKS OF WAITING
    {since} packs and it finally happened
    worth every pack
    the prophecy is fulfilled
    the legends were true
    I am going to cry
    I am crying actual tears
    tears of joy
    best day of my life and it is not even my card
    I need to tell everyone
    the grail emerges
    the grail appears
    holy grail
    THE HOLY GRAIL
    quest complete
    QUEST COMPLETE
    achievement unlocked: grail
    the dream came true
    dreams do come true
    manifestation works
    I manifested this
    we all manifested this
    chat did this together
    teamwork
    the chat believed
    I never stopped believing
    the believers were right
    we were so right
    unbelievable
    UNBELIEVABLE
    standing ovation
    everyone stand up
    on my feet
    jumping up and down
    I scared my neighbors
    my whole house heard me
  `),
  grailMiss: lines(`
    no {name} again
    {since} packs and still no {name}
    the {name} is out there
    next pack is the {name} pack
    {name} hunt continues
    the hunt goes on
    {name} where are you
    {name} is hiding
    {name} is shy
    {name} is in the next one, trust
    I can feel {name} getting closer
    {since} packs, the hunt continues
    still hunting {name}
    {name} counter: {since}
    pack {since} without {name}
    one day, {name}
    someday {name} will be ours
    {name} please
    please {name}
    {name} come home
    the {name} search party continues
    search party for {name}
    we will find {name}
    {name} is a myth
    is {name} even real
    {name} exists, I have seen pictures
    keep hunting chat
    never give up on {name}
    the grail hunt never sleeps
    {since} down, who knows how many to go
  `),
  train: lines(`
    HYPE TRAIN LEVEL {level}
    choo choo
    all aboard
    the train is not stopping
    HYPE TRAIN
    level {level} lets go
    CHOO CHOO
    all aboard the hype train
    the hype train has left the station
    next stop: Lotus town
    next stop: big hit
    the conductor says keep ripping
    tickets please
    I bought a ticket
    first class on the hype train
    hype train goes brrr
    full steam ahead
    full speed
    faster faster
    LEVEL {level}
    level {level}!!!
    we hit level {level}
    can we get to level {level} and beyond
    keep it going
    do not stop now
    the train needs more packs
    feed the train
    feed the train packs
    the train runs on cardboard
    the train runs on hype
    hype levels critical
    hype overload
    hype is real
    I am on the train
    everyone get on the train
    no one leaves the train
    the train never stops
    chugga chugga
    this train is unstoppable
    unstoppable
  `),
  goal: lines(`
    GOAL MET
    we did it chat
    goal smashed
    chat funded {goal}
    {goal} secured
    {goal} unlocked
    {goal} is ours, thanks chat
    goal complete
    GOAL COMPLETE
    chat delivered
    chat always delivers
    best chat ever
    teamwork makes the dream work
    the community did this
    proud of this chat
    so proud of everyone
    next goal next goal
    on to the next goal
    what is the next goal
    bigger goal now
    let's go for the next one
    another goal down
    goal crushed
    obliterated the goal
    the bar is full
    look at that full bar
    progress bar satisfying
    that bar filled so fast
    we are generous tonight
    generosity hours
  `),
  pollMore: lines(`
    OPEN ANOTHER
    another one
    chat has spoken
    democracy wins
    one more
    the people want more
    MORE
    MORE PACKS
    the vote is clear
    landslide
    landslide victory
    it was never close
    unanimous basically
    the people have spoken
    you heard them
    no choice really
    chat decides, streamer obeys
    the chat demands
    chat wants packs
    packs packs packs
    keep going
    never stop
    we vote again next pack
    I voted
    I voted twice (I did not)
    my vote counted
    voting is fun
    best poll ever
    polls are my favorite part
    rip it
    rip another
    open open open
    yes yes yes
    obviously open another
    as if stopping was an option
    stop was never an option
    who voted stop lol
    the stop voters are in shambles
    sorry stop voters
    majority rules
  `),
  pollStop: lines(`
    NOOOO
    boo, open another
    coward
    fine, take a break
    streamer will be back
    noooooo
    the people voted for more
    democracy ignored
    overruled
    overruled by the streamer
    the streamer has spoken
    okay fair
    responsible choice honestly
    smart move
    wise
    wallet says thank you
    wallet is relieved
    a rare moment of restraint
    restraint, who is this
    break time then
    snack break
    stretch break
    water break
    see you next pack
    we wait
    we will be here
    patiently waiting
    impatiently waiting
    the suspense
    ok but one more after the break
  `),
};

// shorter pools that are not worth a block of their own
// the uncommons are up: chat wakes back up after the commons
L.unc = lines(`
  uncommons now
  here come the uncommons
  ooh uncommon time
  the silver symbols, chat
  uncommons wake me up
  ok now we are talking
  middle slot energy
  uncommon, show us
  this is where it gets good
  getting warmer
  the good part is coming
  uncommons, then THE RARE
  one step closer
  chat is back
  WAKE UP CHAT, UNCOMMONS
  uncommon {name}
  {name} is a solid uncommon
  {name}, respect
  oh {name}, nice
  {name} in the uncommon slot
  I always liked {name}
  {name} has the best art in the slot
  we take those
  not bad not bad
  closer to the rare
  3 uncommons then the moment
  the tension is back
  ok I am sitting up now
  uncommon slot never disappoints
  I live for the uncommons honestly
`);
// the rare is the next card: chat loses it before anyone sees it
L.rareUp = lines(`
  RARE TIME
  RARE NEXT
  THE RARE IS NEXT
  THIS IS IT CHAT
  RARE SLOT RARE SLOT
  SHOW US THE RARE
  moment of truth
  everyone hold your breath
  drumroll please
  I CAN NOT LOOK
  one card left
  this is what we came for
  it all comes down to this
  PLEASE PLEASE PLEASE
  big one big one big one
  no lands no lands no lands
  chat be quiet this is serious
  manifesting
  my heart is pounding
  oh here we go
  slow roll it
  CHAT WE ARE HERE
  whatever it is, I am happy
  flip it flip it flip it
  do not rush this
  the gold symbol is coming
  last card energy
  everyone type your guess
  I have my eyes closed
  ok I am standing up for this
`);
// the rare just showed
L.rareHit = lines(`
  it is {name}
  {name}!!
  RARE: {name}
  {name}, CHAT
  OK {name} IS THE RARE
  we got {name}
  THERE IT IS
  the gold symbol, chat
  {name} in the rare slot
  RARE REVEALED
  I knew it would be {name}
  nobody guessed {name}
  {name} hello
  the rare is {name}, everyone
  ok {name}, I see you
  {name} reveal, clip it
  {name} spotted
  we have a rare
  that is the rare? ok ok
  {name} it is
`);
// a pack or deck turns out to have been resealed with junk inside
L.resealed = lines(`
  RESEALED
  RESEALED PACK
  that is not {set}
  that card is from like 2025
  that is a TOKEN
  a token? in a {set} pack??
  wait those are not {set} cards
  somebody got to that pack first
  the wrapper was too shiny, I knew it
  I said the crimp looked weird
  that pack has been opened before
  the old switcheroo
  pack was searched and resealed, classic
  they took the good stuff and left us bulk
  oh no, oh no no no
  this is a crime scene
  call the card shop
  get the receipt out
  refund refund refund
  REFUND
  you can get your money back on that, right?
  this is why you buy from a real shop
  modern bulk in a {set} wrapper, incredible
  whoever did this owes us an apology
  the glue on that wrapper, chat
  chat, we got scammed
  RIP the pack
  I have never seen this live
  clip it, this is history
  the junk tour begins
  basic lands from the future
  I hate this and I love it
  honestly funniest thing to happen on stream
  F
  F in the chat
  ok that is actually hilarious
  not the resealed pack
  a pack of pure disappointment
  how did they even get it sealed again
  ziplock and a lighter, I bet
  pack weight checkers in shambles
  somebody weighed this one and kept the rare
  the rare is in someone else's binder now
  we were robbed in broad daylight
  that is a crime against cardboard
`);
L.junk = lines(`
  {name}? from {set}?
  {name} lol
  another one
  more junk
  {name} has never been in a {set} pack
  that card is younger than me
  {name}, from the future
  bulk bin special
  this is a dollar box pack
  {name} worth nothing
  keep going I guess
  junk, junk and more junk
  the junk keeps coming
  how many tokens can one pack hold
`);
L.refund = lines(`
  money back! {amount}
  REFUND SECURED
  the shop paid up, {amount}
  justice
  W shop
  good shop, honest shop
  {amount} back in the bank
  we are whole again
  never forget the resealed pack
  receipts matter, chat
  refund W
  that shop is legit
  back to ripping
`);
L.lost = lines(`
  NOOOO
  EXFED LOST IT??
  not the card
  the truck ate it
  somebody check the depot
  that card was in the slab line
  call ExFed right now
  i am filing a claim on your behalf
  the card is gone. the card is GONE
  shipping insurance?? tell me there was insurance
  checking the tracking page… it says "vibes"
  F in the chat
  F
  F F F
  we will never financially recover
  RIP {card}
  {card} is on a beach somewhere now
  this is the worst stream ever (i am staying)
  ExFed strikes again
  i have seen this before. it ends in tears
  the delivery driver is a {card} collector now
  wait wait wait
  please be a joke
  how do you lose a card
  my heart cannot take this
  it was in the box!! i saw the box!!
`);
L.found = lines(`
  JUST KIDDING??
  i aged ten years
  ExFed you menace
  that was cruel and i loved it
  {card} is safe!!
  i was already writing the eulogy
  never scare me like that again
  ok i am breathing now
  the prank got me
  LMAO they got us
  it was under the seat the whole time
  W ExFed (barely)
  my F was premature
  taking back my F
  phew
  back to grading
`);
L.grailPick = ['good luck', 'it is in the next pack', 'manifesting', 'the hunt begins', 'great choice', 'bold pick', 'ambitious', 'we believe', 'that is a dream card', 'that is the one', 'locking it in', 'the hunt is on'];

export const TIPS = {
  idle: lines(`
    love the stream
    for the sleeves fund
    buy yourself a toploader
    hello from the lurkers
    for the pack fund
    keep ripping
    first tip, be nice
    for the vibes
    thanks for the content
    this stream got me through my week
    happy to be here
    for the binder
    snack money
    a small thank you
    for the next rip
    cheers from far away
    a little something
    keep the dream alive
    to the grail hunt
    lurker tip
  `),
  big: lines(`
    THAT PULL
    take my money
    I had to after that
    for the toploader
    deserved
    frame it
    grade that immediately
    for the slab
    celebration tip
    I am still shaking
    that was worth it
    best moment of the stream
    HISTORIC
    for the frame
    I witnessed greatness
  `),
  loss: lines(`
    for the therapy
    you need this more than me
    rent money, sorry
    a small consolation
    for the next pack, you will get it
    for your wallet
    pity tip
    sympathy tip
    a hug in tip form
    to soften the blow
    the chat has your back
    rebuild fund
    comeback fund
    for the recovery
    sorry for laughing
  `),
  good: lines(`
    nice pull
    clean hit
    enjoy
    sleeve it with this
    good one
    well earned
    W tip
    for the binder page
    nice one
    solid pull
  `),
};

// small additions that make the same line read differently each time
export const PREFIX = ['chat ', 'ok but ', 'wait ', 'yo ', 'lol ', 'ngl ', 'honestly ', 'not gonna lie ', 'real talk ', 'hold on ', 'ok ', 'listen ', 'friends ', 'folks ', 'everyone ', 'oh ', 'omg ', 'lmao ', 'hey ', 'see ', 'told you ', 'calling it, ', 'hot take: ', 'genuinely ', 'low key ', 'pls ', 'imo ', 'y\'all ', 'alright ', 'oh man ', 'oh wow ', 'ahh ', 'wow ', 'yep ', 'nah ', 'ok ok ', 'so ', 'and ', 'also '];
export const SUFFIX = [' lol', ' lmao', ' fr', ' !!', '!!!', ' xD', ' :O', ' o7', ' <3', ' ngl', ' tbh', ' haha', ' :D', ' :)', ' :(', ' ;-;', ' T_T', ' kek', ' gg', ' W', ' fr fr', ' no cap', ' (respectfully)', ' i swear', ' chat', ' again', ' +1', ' same', ' 10/10', ' honestly', ' for real', ' lets go', ' ok', ' tho', ' hehe', ' hahaha', ' omg', ' wow', ' !!!!', ' ???', ' ...', ' yes', ' clip that', ' (affectionate)', ' <3 <3'];

// viewer names: a few dozen regulars plus names built from parts, so each stream has a different crowd
export const REGULARS = [
  'ManaBurnMike', 'SwampDweller42', 'tapped_out_tina', 'GoblinGrinder', 'lotus_dreamer', 'OldSchoolOtis',
  'IslandEnjoyer', 'fizzle_queen', 'deckmaster_dan', 'ShuffleSally', 'dual_land_dana', 'PlainsPilgrim',
  'TopdeckTom', 'binder_brain', 'PackSniffer', 'MulliganMo', 'cardboard_cathy', 'RulebookRory',
  'serra_simp', 'ForestFloor99', 'wrapper_smeller', 'sleeve_it_steve', 'counterspell_cal', 'BoltTheBird',
  'scry2_sam', 'mountain_mel', 'TheRealMoxFox', 'ancestral_andy', 'goldborder_gus', 'pack_fresh_pia',
  'llanowar_lou', 'darkritual_dee', 'unsleeved_ursula', 'CraterCrusher', 'wheel_of_wendy', 'shivan_shane',
  'GrizzlyBearsFan', 'scathe_zombie_zed', 'juggernaut_jo', 'MonsRaider', 'orcish_oriflamme', 'twiddle_tess',
  'fireball_fiona', 'HowlingMine', 'sol_ring_sid', 'timetwister_tam', 'nevinyrral_nat', 'clone_carla',
  'GiantGrowthGabe', 'stone_rain_ray', 'healing_salve_hal', 'ancestral_amy', 'icy_manipulator', 'kird_ape_kai',
  'BirdsOfParadiseBea', 'LordOfAtlantis', 'sengir_sam', 'pearled_unicorn', 'ironroot_iris', 'drudge_dash',
  'MahamotiMax', 'royal_assassin_ro', 'demonic_tutor_dt', 'wild_growth_wren', 'braingeyser_bo', 'fork_finn',
];
const PART_A = ['mana', 'swamp', 'island', 'goblin', 'lotus', 'mox', 'scry', 'shuffle', 'bolt', 'sleeve', 'binder', 'deck', 'tapped', 'wrapper', 'pack', 'rare', 'land', 'dual', 'serra', 'shivan', 'llanowar', 'counter', 'topdeck', 'mull', 'cardboard', 'booster', 'ritual', 'ruby', 'pearl', 'jet', 'emerald', 'sapphire', 'prism', 'orb', 'drake', 'wurm', 'elf', 'orc', 'djinn', 'juggernaut', 'bear', 'zombie', 'wall', 'lich', 'shade', 'specter', 'unicorn', 'pegasus', 'wraith', 'ogre', 'troll', 'imp', 'kobold', 'vampire', 'dragon', 'angel', 'golem', 'sphinx', 'tutor', 'fireball', 'disenchant', 'plowshare', 'counterspell', 'shatter', 'regrowth', 'tranquility', 'hurricane', 'earthquake', 'stasis', 'mindtwist'];
const PART_B = ['enjoyer', 'gremlin', 'wizard', 'fan', 'hoarder', 'collector', 'fiend', 'sniffer', 'dreamer', 'pilgrim', 'keeper', 'hunter', 'ripper', 'lurker', 'tapper', 'shuffler', 'goblin', 'nerd', 'mage', 'sorcerer', 'druid', 'cleric', 'knight', 'scholar', 'archivist', 'pal', 'friend', 'connoisseur', 'appreciator', 'apprentice', 'master', 'tourist', 'witness', 'believer', 'enthusiast', 'curator', 'guardian', 'whisperer', 'goblet', 'dabbler'];
const caps = (s) => s[0].toUpperCase() + s.slice(1);
export function makeName(pick, chance) {
  const a = pick(PART_A), b = pick(PART_B);
  const n = chance(0.45) ? String(Math.floor(Math.random() * (chance(0.5) ? 100 : 10000))) : '';
  const style = Math.floor(Math.random() * 4);
  if (style === 0) return `${a}_${b}${n}`;
  if (style === 1) return `${caps(a)}${caps(b)}${n}`;
  if (style === 2) return `${a}${b}${n || 'x'}`;
  return `the${caps(a)}${caps(b)}${n}`;
}

// how many distinct messages these pools can make, for the tests
export function variety() {
  let written = 0;
  for (const k of Object.keys(L)) written += L[k].length;
  for (const k of Object.keys(TIPS)) written += TIPS[k].length;
  return { written, dressed: written * (1 + PREFIX.length) * (1 + SUFFIX.length) };
}

// chatter built from parts: opinions, debates and memories about the old cards
const CARDS = ['Lightning Bolt', 'Dark Ritual', 'Swords to Plowshares', 'Counterspell', 'Giant Growth', 'Llanowar Elves', 'Serra Angel', 'Shivan Dragon', 'Sengir Vampire', 'Hypnotic Specter', 'Juggernaut', 'Lord of Atlantis', 'Royal Assassin', 'Mahamoti Djinn', 'Black Lotus', 'Mox Pearl', 'Mox Sapphire', 'Mox Jet', 'Mox Ruby', 'Mox Emerald', 'Time Walk', 'Ancestral Recall', 'Timetwister', 'Sol Ring', 'Demonic Tutor', 'Wheel of Fortune', 'Mind Twist', 'Braingeyser', 'Fireball', 'Disenchant', 'Regrowth', 'Wrath of God', 'Balance', 'Birds of Paradise', 'Clone', 'Control Magic', 'Icy Manipulator', 'Howling Mine', 'Nevinyrral\'s Disk', 'Rock Hydra', 'Force of Nature', 'Lord of the Pit', 'Demonic Hordes', 'Air Elemental', 'Prodigal Sorcerer', 'Sorceress Queen', 'Wall of Wood', 'Grizzly Bears', 'Scathe Zombies', 'Mons\'s Goblin Raiders', 'Hurloon Minotaur', 'Pearled Unicorn', 'Mesa Pegasus', 'Gray Ogre', 'Hill Giant', 'Ironroot Treefolk', 'Craw Wurm', 'Earth Elemental', 'Fire Elemental', 'Water Elemental', 'Stone Giant', 'Goblin King', 'Zombie Master', 'Kird Ape', 'Plague Rats', 'Drudge Skeletons', 'Frozen Shade', 'Will-O\'-The-Wisp', 'Bog Wraith', 'Nightmare', 'Holy Strength', 'Unholy Strength', 'Healing Salve', 'Stone Rain', 'Shatter', 'Twiddle', 'Unsummon', 'Power Sink', 'Psionic Blast', 'Stream of Life', 'Tranquility', 'Hurricane', 'Earthquake', 'Wild Growth', 'Channel', 'Berserk', 'Fork', 'Copy Artifact', 'Living Wall', 'Rod of Ruin', 'Ivory Tower', 'Jade Statue', 'Glasses of Urza', 'Celestial Prism', 'Black Vise', 'Winter Orb', 'Armageddon', 'Karma', 'Animate Dead', 'Raise Dead', 'Terror', 'Paralyze', 'Pestilence', 'Lifeforce', 'Deathgrip', 'Personal Incarnation', 'Tundra', 'Underground Sea', 'Badlands', 'Taiga', 'Savannah', 'Scrubland', 'Volcanic Island', 'Bayou', 'Plateau', 'Tropical Island'];
const OPINIONS = ['is so underrated', 'is the best card in the set', 'has my favorite art', 'is pure nostalgia', 'is a kitchen table legend', 'is still so good', 'is so goofy and I love it', 'is a classic', 'is the reason I started playing', 'was in every deck I built as a kid', 'was my first rare', 'is criminally underrated', 'is overrated, fight me', 'is beautiful in person', 'is iconic', 'is peak 1993', 'deserves more love', 'is a vibe', 'never gets old', 'is comfort food in card form', 'is the coolest card ever printed', 'is what Magic is all about', 'still lives in my head', 'has the best flavor text', 'is so weird for 1993', 'scared me as a kid', 'won me so many games', 'lost me so many games', 'is a top ten card for me', 'gives me chills', 'is a work of art', 'belongs in a museum', 'is a powerhouse', 'is just fun', 'is perfect, no notes'];
const MEMORIES = ['keep their cards in a shoebox', 'play on the school bus', 'shuffle with rubber bands around the deck', 'use pennies as counters', 'trade cards at lunch', 'read the rulebook cover to cover', 'build a deck with 20 lands and 40 creatures', 'play with no sideboard and no idea', 'make up their own rules', 'think the rare was the one with the most text', 'sleeve nothing back then', 'draw on a card as a kid', 'lose a whole deck at a sleepover', 'buy packs at the gas station', 'save allowance for a starter', 'play at the kitchen table with family', 'argue about the rules for an hour', 'use dice from board games as counters', 'store cards in a tackle box', 'carry a binder to school'];
const OPENERS = ['', '', '', 'ngl ', 'honestly ', 'hot take: ', 'reminder that ', 'fun fact: ', 'unpopular opinion: ', 'everyone knows '];
const VS = ['{a} or {b}?', '{a} vs {b}, go', '{a} > {b}', 'hot take: {a} is better than {b}', 'trading my {a} for your {b}', '{a} and {b} in the same deck, dream team', 'which is cooler, {a} or {b}', '{a} beats {b} every time', 'would you rather pull {a} or {b}', '{a} art beats {b} art, no contest'];
const ABOUT = ['my first deck had {a} in it', 'I still have my old {a}', 'traded away a {a} once, still hurts', 'who here owns a {a}', 'waiting for a {a} pull', 'pls be {a}', 'calling it: {a} in this pack', 'manifesting {a}', 'I would cry if we pulled {a}', 'a {a} would make my night', 'the {a} art is stunning', 'imagine a {a} right now', 'I once lost a game to {a}', 'my friend always played {a}', 'remember when everyone feared {a}', 'is {a} even in this set', 'I keep my {a} in a toploader', 'the price of {a} these days is wild', '{a} enjoyers where you at', 'one {a} please, pack'];
export function genIdle(pick, chance) {
  const a = pick(CARDS);
  let b = pick(CARDS); if (b === a) b = pick(CARDS);
  const r = Math.random();
  if (r < 0.34) return `${pick(OPENERS)}${a} ${pick(OPINIONS)}`;
  if (r < 0.6) return pick(VS).replace('{a}', a).replace('{b}', b);
  if (r < 0.88) return pick(ABOUT).replace('{a}', a);
  return `anyone else ${pick(MEMORIES)}?`;
}
export function genVariety() {
  return CARDS.length * (OPINIONS.length * OPENERS.length + VS.length * (CARDS.length - 1) + ABOUT.length) + MEMORIES.length;
}

// one regular who only wants the streamer to open Homelands or Fallen Empires
export const HOMIE = {
  name: 'OpenHomelandsPls',
  idle: lines(`
    open Homelands
    ok but have you considered: Homelands
    Fallen Empires pack next?
    chat, raise your hand if you want Homelands
    still waiting on that Homelands pack
    Homelands when
    Fallen Empires when
    any Homelands in the back room?
    I would tip my whole wallet for a Homelands pack (I would not)
    real collectors open Fallen Empires
    Homelands is the true power set
    have you read the Homelands flavor text? cinema
    Fallen Empires has 5 different Thallid arts, just saying
    imagine the Thrull variety in a Fallen Empires pack
    one Homelands pack, for me, as a treat
    I have asked 47 times and I will ask 48
    day {packs} of asking for Homelands
    Homelands supremacy
    Fallen Empires supremacy
    Homelands or Fallen Empires, I am not picky
    my binder has 300 Thallids and room for more
    Serra Bestiary is my grail
    opening Homelands would fix the economy
    please the people want Homelands
    the people (me) want Homelands
    I made a petition for Homelands, it has 1 signature
    Homelands would make this stream legendary
    a Fallen Empires box would be peak content
    every pack you open that is not Homelands makes me sad
    I respect {set} but have you tried Homelands
    {set} is fine I guess, Homelands though
    chat back me up on Homelands
    pls pls pls Homelands
    Homelands stream next week? I will bring snacks
    you know what this needs? Fallen Empires
    the Fallen Empires wrapper is so pretty though
    Homelands Ihsan's Shade could be ours
    Fallen Empires Hymn to Tourach though!!
    Homelands is underrated and I will die on this hill
    there are dozens of us Homelands fans. dozens
    I am the Homelands fan club president and treasurer
    the Fallen Empires lore goes hard actually
    my whole personality is Homelands
    I dream in Thallid
    gonna keep asking until it happens
  `),
  react: lines(`
    see, this would not happen with Homelands
    Homelands would never do this to you
    sign that you should open Fallen Empires
    the universe is saying Homelands
    Fallen Empires was right there
    told you, open Homelands
    the pack gods want Fallen Empires
    switch to Homelands, trust me
    a Thallid would have been better
    honestly a Fallen Empires common is worth more emotionally
    this is the Homelands sign I was waiting for
  `),
  hit: lines(`
    ok nice but imagine this in Homelands
    great pull, now do Homelands
    that is cool, Homelands next to celebrate?
    congrats!! Fallen Empires to celebrate?
    big hit means it is Homelands time
    W, now open Fallen Empires to balance it out
  `),
  poll: lines(`
    I voted Homelands
    where is the Homelands option
    write-in vote: Fallen Empires
    rigged poll, no Homelands option
    Homelands 100%
  `),
  replies: lines(`
    @OpenHomelandsPls no
    @OpenHomelandsPls not again lol
    @OpenHomelandsPls never change
    @OpenHomelandsPls one day, friend, one day
    @OpenHomelandsPls the dedication is impressive
    @OpenHomelandsPls I am starting to agree with you
    @OpenHomelandsPls please, I am begging you
    @OpenHomelandsPls the Thallids miss you
    @OpenHomelandsPls you are the hero this chat needs
    @OpenHomelandsPls LMAO every single time
    @OpenHomelandsPls someone get this person a Homelands pack
    @OpenHomelandsPls ok fine, Fallen Empires is kind of cute
    @OpenHomelandsPls we know
    @OpenHomelandsPls the most consistent viewer here
    Homelands person is back
    the Homelands regular never misses
    there they go again with Homelands
    every stream, without fail, Homelands
  `),
};
HOMIE.tips = lines(`
  open Homelands pls
  this tip is for a Homelands pack
  Fallen Empires fund
  Homelands fund, do not spend it on anything else
  for one (1) Fallen Empires pack
  consider this a Homelands deposit
  I will match it if you open Homelands
  tip goes up every time you do not open Homelands
  Homelands please, I am begging
  saving up for your Homelands pack
  another Homelands tip, you know the drill
  Fallen Empires or I riot (peacefully)
  for the Thallids
  Homelands tax
  this is a bribe for Fallen Empires
  please let my tips speak for themselves: Homelands
  I will keep tipping until Homelands happens
  Serra Bestiary fund
  one Homelands pack and I will finally rest
  Homelands, I believe in you
`);
// when the streamer finally opens Homelands or Fallen Empires
HOMIE.joy = lines(`
  WAIT
  IS THAT {set}
  IT IS HAPPENING
  I HAVE WAITED SO LONG FOR THIS
  {set}!!!!!!!!
  chat I am shaking
  best stream of all time, no contest
  I knew this day would come
  this is the greatest moment of my life
  thank you thank you thank you
  everyone be quiet, this is sacred
  the prophecy is fulfilled
  {set} PACK, I AM NOT OKAY
  someone clip this for me please
  I told you all. I TOLD YOU.
  ok I can rest now
  look at that wrapper. beautiful.
  I am framing this stream
`);
HOMIE.joyTips = lines(`
  THANK YOU FOR OPENING {set}
  as promised: for the {set} pack
  all my savings for this moment
  {set}!!! take my money
  best day ever, here is a tip
`);
HOMIE.joyChat = lines(`
  @OpenHomelandsPls IT FINALLY HAPPENED
  @OpenHomelandsPls congrats friend
  @OpenHomelandsPls your dream came true
  OpenHomelandsPls is going to explode
  someone check on OpenHomelandsPls
  this is for you, OpenHomelandsPls
  we did it chat, we opened {set}
  OpenHomelandsPls has never been happier
  I am weirdly emotional about this
  the Homelands regular won
`);
