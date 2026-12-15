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
    just walked in, what did I miss
    the notification hit at the perfect time
    dropped everything for this
    skipped dinner for this, worth it
    hi from the night shift
    on my break, make it count
    hey chat, good vibes only
    cardboard church is in session
    the ritual calls and I answer
    who else is here from last stream
    back again, can't stop won't stop
    I've been refreshing for ten minutes
    the best part of my week
    logging in from the couch
    hi from a very rainy day
    hi from a very sunny day
    hi from my grandma's wifi
    first time chatter, long time lurker
    lurker reporting for duty
    hi everyone, I brought good luck
    I brought bad luck, sorry in advance
    my luck is neutral today
    hi streamer, hi wrapper, hi rares
    here for the old cards and the good people
    present and accounted for
    sorry I'm late, was opening my own packs
    tea's ready, let's go
    coffee's ready, let's go
    hot chocolate ready, let's go
    the snacks are out
    good evening card goblins
    good morning cardboard enthusiasts
    hello from the waiting room
    watching from my phone under the desk
    hi, my cat is watching too
    my dog says hi
    my whole family is watching, behave
    everyone wave at my mom
    hey hey hey
    yoooo
    the stream is up!!
    LETS GOOO
    finally
    I've been waiting all day
    we ride again
    another day, another rip
    the crew is here
    who's ready to make bad decisions
    the vibes are immaculate already
    I can smell the cardboard
    I set a reminder and it worked
    how's everyone doing
    hi friends, missed you all
    back from vacation, what did I miss
    it's been a week, what are we opening
    the regulars are here, we can start
    can't believe I almost missed this
    my alarm was named "pack stream"
    let me grab a snack real quick
    ok I'm settled in
    blanket, snacks, stream, perfect
    hello from the other side of the world
    it's 3am here, worth it
    it's noon here, perfect timing
    I'm supposed to be studying
    I'm supposed to be working
    I'm supposed to be sleeping
    nobody tell my boss
    I'm hiding in the break room
    lunch stream gang
    evening stream gang
    weekend stream gang
    weekday stream gang, rebels
    hi to the mods
    mods are here, we're safe
    the mods brought cookies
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
    does anyone else sort by color first
    I sort by set and then by number, I'm a monster
    alphabetical sorting is chaos
    my binder is organized by vibes
    chat what's your favorite old-school land
    favorite old card frame, go
    the old card backs are the best card backs
    nothing beats the 93 frame
    remember when every card had flavor text
    flavor text was the best part
    the old art had so much character
    the old art was painted, you can tell
    I used to trace the art as a kid
    my first deck was all green
    my first deck was all creatures and two lands
    we all made the 20 land mistake
    playing with 75 cards because I couldn't cut any
    who else had a shoebox collection
    shoebox gang
    rubber band shuffling, the dark ages
    I still have rubber band marks on my old cards
    the corners of my childhood cards are gone
    we didn't know what sleeves were
    sleeves were for nerds, now we're the nerds
    double sleeving is self care
    triple sleeving is a lifestyle
    the deck box is part of the outfit
    my deck box has stickers on it
    I keep my best cards in a safe now
    I keep my best cards in a sock
    the sock method is undefeated
    how many binders does everyone have
    I have three binders and a dream
    I have one binder and a lot of feelings
    the binder is full, need a new binder
    binder pages are expensive now
    the smell of a new binder
    binder smell vs pack smell, debate
    pack smell wins
    nothing beats old pack smell
    I would buy a candle that smells like old packs
    someone make the pack candle
    the pack candle would sell out
    chat what's for dinner
    I'm eating cereal for dinner, don't judge
    snack check, what's everyone eating
    pretzels and packs, perfect combo
    chips and cardboard
    pizza night stream
    this stream is my comfort show
    the vibes in here are always good
    nicest chat on the internet
    this chat is wholesome, I love it
    no drama, just cardboard
    just a bunch of friends and old cards
    we are all one big card goblin family
    the hobby brings people together
    I met my best friend trading cards
    my partner doesn't understand this and that's ok
    my partner is watching too, hi
    my kid asked what I'm watching and I said history
    it IS history
    these cards are older than half of chat
    these cards are older than me
    these cards are older than my parents' marriage
    I remember buying these at the toy store
    I remember buying these at the comic shop
    the comic shop was the place to be
    my local shop had the best owner
    shout out to every card shop owner
    support your local card shop
    the card shop smell is a core memory
    the bell on the shop door, core memory
    glass cases full of rares, core memory
    staring at the rare case for hours
    the rare case was a museum to me
    we used to trade at recess
    trading at recess got me in trouble
    the teacher took my cards once
    my teacher took my cards and never gave them back
    somewhere a teacher has my old Serra Angel
    my mom threw out my cards, I'm still not over it
    everyone has a "my mom threw out my cards" story
    my cards survived three moves
    my cards survived a flood, sort of
    my cards survived my little brother
    my cards did not survive my little sister
    I traded a dual land for a dragon, worst trade ever
    I traded a Mox for a binder full of commons, as a kid
    trading regrets thread, go
    my biggest regret is not buying more back then
    we all should have bought more
    hindsight is twenty twenty
    in 1994 nobody knew
    in 1994 everyone wanted dragons
    dragons were the dream
    Shivan Dragon was the coolest thing in the world
    Serra Angel was the queen of the kitchen table
    the kitchen table was the real format
    house rules were the best rules
    we had a house rule for everything
    we let you draw two cards if you were sad
    the sad draw rule
    who remembers banding
    nobody understood banding
    I still don't understand banding
    banding is a myth
    rampage was weird too
    the old rules were wild
    mana burn, remember mana burn
    interrupts were a whole card type
    interrupts, the good old days
    poison counters, the forgotten win
    someone in my group always played poison
    there was always that one friend with land destruction
    the land destruction friend, we all knew one
    the counterspell friend
    the deck with only rares friend
    I was the friend with only commons
    commons deck gang
    the cheapest deck always won somehow
    chat how long have you been playing
    since 94 for me
    started last year, loving the old stuff
    I only collect, I don't play
    I only play, I don't collect
    I do both and my wallet suffers
    my wallet has suffered since 1993
    my wallet is a binder now
    the hobby is expensive but the friends are free
    chat is free, the cards are not
    the stream is free, the packs are not
    watching other people open is the cheapest hobby
    I live through the streamer's packs
    the streamer's luck is my luck
    we are all in this together
    the luck is shared
    when the streamer wins, we all win
    when the streamer loses, we all cope together
    cope is a team sport
    we've coped so much together
    chat therapy is open
    I'm at peace with whatever we pull
    I'm not at peace, I want a Lotus
    everyone wants a Lotus
    does anyone actually own a Lotus
    I've seen one in person once
    I touched a Lotus once at a convention
    the Lotus was behind glass, I licked the glass (kidding)
    behind glass is where Lotuses live
    the glass case Lotus, a natural habitat
    the Lotus in the wild is very rare
    the wild Lotus, a legend
    someone pulled one at my shop in the 90s, they said
    everyone has a friend who pulled a Lotus once
    my friend's cousin pulled one
    the friend's cousin Lotus, classic story
    nobody ever pulls one themselves
    except the streamer, maybe, tonight
    manifesting
    manifesting hard
    I'm sending good vibes through the screen
    vibes sent
    vibes received
    the vibes are building
    the energy in here is wild
    the energy in here is calm, nice
    chill stream tonight
    I love the calm before the rip
    the calm before the storm
    it's quiet... too quiet
    chat is sleepy
    chat wake up
    chat is never sleepy
    I'm awake now
    someone tell a joke
    what's a goblin's favorite snack, mountain chips
    that was bad, keep going
    why did the zombie bring a deck, to raise the dead (to raise the stakes)
    I'll see myself out
    the jokes are as old as the cards
    dad jokes stream
    the jokes are on topic at least
    what's everyone's favorite card name
    "Mishra's Factory" is a great name
    "Juzam Djinn" sounds like a spell
    "Lord of Atlantis" is royalty
    "Goblin Balloon Brigade" is my favorite name ever
    "Wall of Wood" is just a fence
    "Dwarven Demolition Team" sounds like a band
    "Llanowar Elves" is a whole personality
    favorite flavor text anyone
    the old flavor text was poetry
    the old flavor text was confusing poetry
    "Its spell" no wait
    I quote flavor text in real life
    my friends hate when I quote flavor text
    I name my pets after cards
    my cat is named Lotus
    my dog is named Juggernaut, it fits
    my fish is named Lord of Atlantis
    naming plants after green cards
    my car is named Shivan
    my laptop is named Library
    I named my wifi "Library of Alexandria"
    the card puns never end
    the streamer's luck is due
    the streamer is due a hit
    due for a hit, statistically (that's not how stats work)
    the gambler's fallacy is my favorite fallacy
    math says nothing, vibes say everything
    I trust the vibes over the math
    I'm a math teacher and I trust the vibes
    the odds are bad but the vibes are good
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
    {set} pack!! here we go
    {set}, oh this is a good one
    {set} is my favorite set, no bias
    {set}, the classic
    {set} hits different
    the {set} wrapper is so pretty
    I love the {set} wrapper art
    {set} packs are getting so rare
    how many {set} packs are even left in the world
    each {set} pack is a piece of history
    {set} at {cost}, gulp
    {cost} for a pack, the hobby is wild
    {cost} for fifteen pieces of cardboard and a dream
    the dream costs {cost}
    {cost} on the line, let's go
    we spent {cost} on vibes
    the vibes better be worth {cost}
    pack number {packs} of the stream
    {packs} packs in, let's keep going
    here comes pack {packs}
    the next one is the one
    this is the one
    this one, I can feel it
    I have a good feeling about this one
    I have a bad feeling about this one
    I have no feelings, just hope
    hope is a {set} pack
    a {set} pack has never let me down (they always let me down)
    {set} rares are so good
    {set} has some sneaky expensive cards
    {set} has my favorite land
    {set} has my favorite art
    I've never seen a {set} pack opened live
    first time I've seen {set} opened
    {set} again? love it
    another {set}, let's go
    we're on a {set} streak
    the {set} streak continues
    let's see what {set} has for us
    {set}, show us something
    {set}, don't let us down
    {set} owes us
    {set} has been cruel lately
    {set} has been kind lately
    calling a rare
    calling an uncommon land
    calling a big hit
    calling pure bulk
    calling a heartbreak
    calling a W
    calling the grail
    calling a common in the rare slot
    the pack is in the hands
    the hands are steady
    the hands are shaking
    steady hands, steady hands
    hold it up to the camera
    show us the wrapper
    the wrapper is so old
    the crimp looks good
    the crimp looks factory
    it's sealed, it's real
    look at that seal, beautiful
    that's a real seal
    no reseal on this one I hope
    check for a reseal (joke)
    open it already
    open it slowly
    open it fast
    rip it like a bandage
    savor the moment
    this is the best part
    the moment before the rip is everything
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
    a sealed {set} box, I'm shaking
    {cost} for a box, chat we're doing it
    {cost}?? for one box??
    the box is real and it's beautiful
    look at the shrink wrap
    the shrink wrap is pristine
    the box is older than me
    the box has survived thirty years for this moment
    thirty years sealed, opened tonight
    this box has waited its whole life
    box break!!!
    box break stream, the best kind of stream
    36 packs of chaos
    36 packs, at least one has to hit
    the box odds are in our favor
    somebody's getting a Lotus tonight (statistically no)
    I'm saving the date, box night
    the whole box, no mercy
    open the box, open the box
    the box is a time capsule
    time capsule opening ceremony
    I'm getting emotional over a box
    a box from {set}, this is museum stuff
    the museum called, they want it back
    cut the shrink carefully
    use a knife, not your teeth
    don't damage the box, it's a collectible
    keep the empty box, it's worth something
    the empty box is a trophy
    the box is going on the shelf after
    we will remember this box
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
    RIP IT
    RIPPP
    the sound, the SOUND
    that rip was clean
    clean rip, perfect form
    the rip was so satisfying
    ASMR rip
    crinkle crinkle
    the wrapper screamed
    the wrapper is free
    the cards can breathe
    first air in thirty years
    the cards are seeing light for the first time since 1994
    hello cards, welcome to the future
    the cards are confused about the year
    nice rip
    textbook rip
    rip of the year
    olympic level rip
    perfect ten rip
    the judges give it a nine
    the rip is good but the stance was off
    form check: excellent
    that rip was violent and I love it
    that rip was gentle and I love it
    smooth like butter
    crunch
    the crunch is unmatched
    crispy
    it's open, it's open
    no going back now
    the pack has been opened
    it's done, the cards are out
    let's see them
    slowly, slowly
    don't flip it too fast
    flip one at a time please
    we need the suspense
    make us wait
    don't make us wait
    the commons first, the pain first
    the commons wall
    we climb the commons wall
    to the rare, we climb
    the journey begins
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
    basic land
    a land
    the land slot
    lands, lands everywhere
    mountain
    island
    forest
    swamp
    plains
    nice land art
    the land art is gorgeous
    the old land art is the best
    I collect old lands
    land collector here, love it
    every deck needs lands
    mana is mana
    ramp it up
    landfall (wrong decade)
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
    a BASIC LAND in the {slot} slot??
    {slot} slot land, the print sheets said no
    the {slot} slot gave us a land LMAO
    a land as the {slot}, comedy
    the sheet chose violence
    land in the {slot} slot, classic old printing
    the {slot} land, a rite of passage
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
    common
    bulk
    another one
    moving on
    cool art though
    I'd play it
    kitchen table classic
    we love a common
    the commons need love too
    nice common
    solid common
    unplayable
    the art carries it
    the flavor text carries it
    someone loves this card
    my friend's favorite card, no joke
    I had four of those
    I had forty of those
    every collection has that one
    bulk but beautiful
    bulk but nostalgic
    the binder filler
    binder filler, approved
    page filler
    one more for the binder
    the binder thanks you
    okay
    mhm
    yep
    next please
    flip
    flip it
    not the rare
    still not the rare
    patience
    almost
    the rare is coming
    the commons are a warm-up
    the warm-up act
    the opening band
    nobody came for the opening band
    the opening band is underrated
    the commons are the heart of the game
    commons win games
    the real MVP is that common
    that common is worth five cents and my love
    a classic common
    a forgotten common
    I forgot that card existed
    I remember that card!
    oh I used to play that
    that card was in my first deck
    that card ended my friendship
    that card started my friendship
    memories
    the nostalgia is real
    that one's a little sleepy
    that one's got energy
    that art is so moody
    the art is wild in that one
    who drew that? beautiful
    the artists back then were legends
    old art is the best art
    that's a goofy one
    goofy cards are the best cards
    silly card, love it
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
    the rulebook!
    read us the rulebook
    the rulebook, a classic
    the rulebook is the real rare
    best pull of the deck
    the rules were so different back then
    the rulebook explains banding (it doesn't)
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
    nice pull
    that's money
    that's a good one
    {name}, solid
    {name} for {price}, nice
    {price}, not bad at all
    we take those
    that's a keeper
    toploader worthy
    sleeve that one
    sleeve it now
    that one pays for something
    that's lunch money
    that's dinner money
    that's a nice dinner
    pizza money
    good hit
    little hit
    sneaky value
    sneaky good
    didn't expect that
    underrated card
    the market likes that one
    {name} goes for {price}?? nice
    {price} for {name}, great
    that's a win in the binder
    binder approved
    the binder smiled
    we're making progress
    the profit is coming
    we're climbing back
    one step at a time
    little W
    I'd trade for that
    can I have that
    I'll trade you two commons
    that's a trade binder card
    that's a keep binder card
    the good binder
    that one goes in the good binder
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
    OH MY
    NO WAYYY
    WHAT DID WE JUST PULL
    {name}!!!!
    {name}!!! {price}!!!
    {price}???
    CHAT
    CHAT CHAT CHAT
    SOMEBODY CLIP THAT
    CLIIIIP
    I'M SCREAMING
    I'M CRYING
    I'M ON THE FLOOR
    I FELL OFF MY CHAIR
    MY NEIGHBORS HEARD ME
    THE HIT
    THERE IT IS
    WE GOT IT
    WE DID IT
    THE STREAM HAS PEAKED
    THIS IS THE BEST DAY
    BEST PULL EVER
    PULL OF THE DECADE
    WE JUST MADE HISTORY
    SLEEVE IT SLEEVE IT SLEEVE IT
    DON'T TOUCH IT
    DON'T BREATHE ON IT
    GLOVES ON
    GET THE SAFE
    CALL YOUR MOM
    TELL EVERYONE
    GG GG GG
    WE'RE RICH
    THE PROFIT
    PROFIT ACHIEVED
    THE PACK PAID FOR ITSELF
    THE PACK PAID FOR THE STREAM
    THE PACK PAID FOR THE YEAR
    UNBELIEVABLE
    I CAN'T BELIEVE IT
    I BELIEVE IT
    I CALLED IT
    I CALLED IT IN CHAT
    SCROLL UP I CALLED IT
    VHG THAT RIGHT NOW
    THAT'S A SLAB
    THAT'S A FUTURE TEN
    THE LUCK
    THE STREAMER IS BLESSED
    BLESSED HANDS
    GOLDEN HANDS
    LET THE STREAMER COOK
    THE STREAMER COOKED
    WHAT A MOMENT
    MOMENT OF THE STREAM
    I'LL NEVER FORGET THIS
    I'M TELLING MY GRANDKIDS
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
    oof
    ouch
    yikes
    that's rough
    that's a bad rare
    {name}, really?
    {name}, the worst rare
    {name} in the rare slot, pain
    {name} for {price}, sad
    {price}, oof
    we've been robbed
    robbed by cardboard
    that rare is bulk
    bulk rare alert
    not the bulk rare
    the bulk rare curse
    classic bulk rare
    the rare that nobody wants
    {name} nobody wants you
    {name} has feelings too
    be nice to {name}
    {name} is somebody's favorite card
    {name} is my favorite card actually
    I'll take {name} off your hands for a dollar
    {name}, worth less than the wrapper
    the wrapper is worth more
    the pack smell was worth more
    we paid {cost} for {name}
    {cost} for that, ouch
    suffering
    anguish
    it is what it is
    the next pack owes us
    shake it off
    it happens
    it happens to the best of us
    the hobby is cruel
    the hobby is a teacher
    the hobby humbles
    humbled again
    the rare slot betrayed us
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
    WE'RE UP {diff}
    +{diff}!!!
    a winning pack!!
    the pack paid off
    the house lost
    the streamer won
    we won
    green pack
    in the green
    profit pack
    the rare paid for it
    that pack was worth it
    worth every penny
    we made money opening packs, rare event
    screenshot the profit
    frame the profit
    remember this feeling
    this is why we open
    we keep winning
    keep it going
    hot streak
    the streak is real
    the streamer is on fire
    fire hands
    we're up, open another
    quit while you're ahead (don't)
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
    down {diff}, fine
    only {diff} down
    small loss, we move
    not bad, not good
    close to even
    a little loss
    a little sad
    minor setback
    we'll make it back
    it's fine, the cards are cool
    collection value went up anyway
    we got cards, that's a win
    the binder is happier
    the binder doesn't care about money
    the money is gone but the cards are here
    cards over cash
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
    down {diff}, OOF
    {diff} gone
    {cost} in, {value} out
    that hurts
    that really hurts
    the pain is real
    financial damage
    my wallet felt that and it's not even mine
    the streamer's wallet is crying
    the bank account
    pray for the bank
    FFFFF
    press F
    rest in peace money
    gone but not forgotten
    the money went to a better place
    the money is in the pack's heart
    that was a donation to the hobby
    we donated to cardboard
    the hobby thanks us
    that's the price of fun
    that's the cost of hope
    hope is expensive
    expensive lesson
    very expensive lesson
    the lesson was not learned
    we will open another (we didn't learn)
    chasing losses, classic
    don't chase (chase)
    the chase continues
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
    the session low
    rock bottom
    we hit rock bottom and started digging
    the graph is going down
    the chart looks like a ski slope
    the ski slope chart
    we're in the basement
    below the basement
    down bad
    historically down bad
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
    still no {name}
    {since} packs and no {name}
    the {name} hunt continues
    {name}, we're waiting
    one day, {name}, one day
    manifesting {name}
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
    the train is moving
    the train is fast
    level {level} train
    train level {level}!!
    nobody can stop the train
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
    {goal} funded!
    goal reached, {goal}
    we did it, {goal}
    chat is so generous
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
    chat has voted
    democracy says open
    one more, one more
    we vote rip
    the vote is unanimous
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
    take a break
    hydrate
    a little break is fine
    the wallet votes stop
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
    uncommon! {name}
    {name}, a decent uncommon
    ooh {name}
    {name} is a sneaky good uncommon
    the uncommon slot is waking up
    the uncommons are here, chat
    silver time (not really silver back then)
    uncommons coming in
    {name}, nice
    {name}, I had that one
    {name} is so playable
    {name} was in every deck
    {name}, a kitchen table staple
    the uncommons are the real ones
    uncommon but uncommonly good
    {name} has great art
    {name} is worth a few bucks I think
    {name}, that's a solid pull
    we're getting warmer
    the rare is getting closer
    uncommons mean the rare is near
    the uncommon parade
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
    rare slot incoming
    here it comes chat
    everybody hold hands
    this is the moment
    deep breath
    stand up for the rare
    the rare, the rare, the rare
    please be good please be good
    I'm begging
    on my knees
    manifesting a big rare
    come on, come on
    flip it slowly
    DON'T FLIP IT FAST
    make it dramatic
    the drama, the suspense
    I can't look
    I'm looking
    everyone quiet for the rare
    SHHHH
    silence for the rare
    the rare slot decides everything
    this is why we're here
    this is what we live for
    the moment of truth
    destiny awaits
    the rare has the power now
    is it a Lotus? (it's not a Lotus)
    it could be a Lotus
    it could be anything
    anything could happen
    dual land please
    power please
    anything over twenty bucks please
    just not a bad rare
    not another bad rare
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
    {name}!
    the rare is {name}
    {name}, okay okay
    {name}, let's see the price
    {name} is the rare, chat
    {name}, could've been worse
    {name}, could've been better
    {name}, I'll take it
    {name}, interesting
    {name}?? huh
    {name} is a fine rare
    {name}, we accept
    {name}, the rare has spoken
    it's {name}
    a wild {name} appears
    {name}, chat react
    {name}, what do we think
    {name}, thoughts?
    {name}, classic rare
    the rare is in, {name}
    {name}, no complaints
    {name}, mild complaints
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
    it's resealed!!!
    someone got here first
    the cards were swapped
    that's not a {set} card
    those aren't even old cards
    modern cardboard in a {set} wrapper
    the audacity
    the glue on that seam, I knew it
    the wrapper looked weird, I said it
    someone has our rares
    the reseal gang strikes again
    crime on stream
    we were scammed by the shop
    the shop got scammed too probably
    somebody's going to jail (in my heart)
    report the reseal
    refund, refund, refund
    ask for a refund right now
    get your money back
    the shop has to pay this back
    that's a crime against cardboard
    the {set} pack is a fake
    the pack lied to us
    the wrapper was a disguise
    inside job
    the oldest trick in the hobby
    weighing would have caught that
    should have weighed it
    never trust a pack that's too heavy
    a reseal in the wild
    we're part of history now, the bad kind
    the reseal hall of fame
    clip it for the reseal compilation
    reseal reveal, iconic
    I've never seen one live
    I'm shaking with rage
    I'm shaking with laughter
    this is the funniest thing that's happened on stream
    not funny, actually, it's tragic
    tragicomedy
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
    junk card
    a token?? in a {set} pack?
    that's a 2020s common
    {name}?? that's not from {set}
    another modern card
    a basic land from this year lmao
    that's a promo from a cereal box (probably)
    junk junk junk
    how much junk is in there
    they stuffed it full
    the junk has art at least
    the junk is honest about being junk
    junk with a nice frame
    at least it's not empty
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
    REFUND
    money back!!
    {amount} back, justice
    the shop made it right
    good shop
    honest shop
    shop W
    the refund came through
    justice for the streamer
    the money returns
    the bank is healed
    we're whole again
    the refund is the real hit
    best pull of the stream: the refund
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
    LOST??
    EXFED LOST THE {card}
    they lost it?!
    the truck lost it
    no no no no
    the {card} is gone
    sue ExFed (don't, it's a joke company)
    I knew we couldn't trust ExFed
    ExFed has one job
    how do you lose a whole package
    the driver threw it in a lake
    somebody's porch has our {card}
    the {card} is on a porch somewhere
    check the neighbor's porch
    it's in the sorting machine
    it's in the warehouse forever
    the warehouse of lost cards
    the void ate it
    the {card} is in the shadow realm
    gone like tears in rain
    I'm not crying you're crying
    my heart dropped
    the stream is cursed
    insurance? anyone?
    was it insured?? WAS IT INSURED
    the tracking number says "lol"
    tracking says delivered to the moon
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
    it was a JOKE
    they found it!!
    I need to sit down
    that was not funny (it was funny)
    ExFed with the prank of the year
    the {card} is safe
    the {card} lives
    we're so back
    the driver's seat strikes again
    under the seat, classic
    ExFed you scared us
    never do that again ExFed
    my heart rate is coming down
    I'm laughing so hard
    ExFed has jokes
    we got pranked by a delivery company
    the {card} survived the truck
    the comeback of the year
`);
L.grailPick = ['good luck', 'it is in the next pack', 'manifesting', 'the hunt begins', 'great choice', 'bold pick', 'ambitious', 'we believe', 'that is a dream card', 'that is the one', 'locking it in', 'the hunt is on'];
L.weigh = lines(`
  are you WEIGHING the pack??
  a scale on stream, bold move
  pack weighing in 2026 is wild
  chat we have a weigher
  the scale came out, I'm scared
  weighing packs is so shady lmao
  what is this, the 90s gas station trick
  the old weigh-and-pick, classic
  that's a crime in at least three card shops
  the card shop owner just felt a chill
  don't let the shop see you doing that
  put the scale away we can all see it
  scale reveal of the century
  the scale knows things
  ok science teacher over here
  grams don't lie
  we are doing math now?
  kitchen scale or jeweler's scale, important question
  weigh it, weigh it, weigh it
  this is how we used to find the rares
  my uncle got banned from a shop for this
  not the scale again
  the scale has never been wrong (it has been wrong)
  scale gang rise up
  I came to see rips, not physics
  chemistry stream now
  how many decimal places are we talking
  the ancient ritual of the scale
  trust the scale
  never trust the scale
  the scale is lying to protect us
  I can't believe we're weighing cardboard
  the pack is nervous
  the scale just judged me personally
  someone call the integrity committee
  weighing a pack and still opening it is peak comedy
  you can't return it after you weigh it, you know that right
  it's not cheating if the pack is already yours
  it's only shady if you put it back
  weighing packs you're going to open anyway is the most honest thing ever
  the scale says vibes
  what's the target weight chat
  anything over 28.5 is a W
  I heard heavy packs have the rare
  heavy packs have the foil, wait wrong decade
  old wives tale but I believe it
  my scale at home is for coffee, same thing really
  weighing is just reading the future with extra steps
  place your bets: heavy or light
  calling heavy
  calling light
  calling perfectly average
  the tension of a kitchen scale
  best part of the stream honestly
  streamer pulled out lab equipment
  I respect the commitment to bits
  scale cam when
  scale needs a name
  we should name the scale
  the scale is the real MVP
  lab coat on, goggles on
  the gram is the most important unit in this hobby
  someone clip the weigh-in
  the weigh-in before the fight
  and in this corner weighing exactly
  the weigh-in has a hype train now
  please don't drop the pack on the scale
  gently, it's 30 years old
  the scale is older than me
  the wrapper is holding its breath
  if it beeps I'm leaving
  weighing it won't change what's inside
  schrodinger's rare
  the rare is in there no matter what the scale says
  the scale cannot hurt you
  it can, it has, it will
  heavier than my hopes
  lighter than my wallet
  all this science for a common rare
  I love that we are being so serious about this
  this is the most scientific thing on this platform
  nothing more 90s than this
  pack weighing is how my local shop went out of business
  the guy at my shop had a scale behind the counter, now I get it
  shops used to sell the light packs to kids
  weighing packs: banned in my house
  real ones remember the scale era
  this is history class
  the scale says the same thing as my heart
  weigh my emotions next
  peer review the scale please
  the scale needs to be calibrated
  did you zero it first
  was it zeroed though
  tare the scale!!
  hold on did you tare it
  the scale was not tared, results void
  ok the weigh-in is official
  scale says go
  scale says no
  the scale is speaking, listen
  we listen and we don't judge (we judge)
  a weigh-in before the rip, this is ceremony
  add it to the ritual
  the ritual grows
  weighing packs is not a personality (it is now)
  the scale is my favorite streamer
  the scale deserves a sub
  tipping the scale
  literally tipping the scale
  someone had to say it
`);
L.weighHeavy = lines(`
  {grams} grams?? HEAVY
  it's heavy, it's heavy, it's heavy
  that pack has something in it
  heavy pack heavy pack heavy pack
  the scale likes this one
  oh that's a fat pack
  chonky pack alert
  that's a rare-weight pack for sure
  heavy packs never lie (they often lie)
  {grams}, chat that's above average
  the rare is THICK in there
  there's a lotus in there I can feel it through the screen
  my scale sense is tingling
  the scale has blessed this pack
  weighed and approved
  this one's got the goods
  heavy like my heart before a rip
  feels heavy from here
  the old timers would grab this one
  the shop owner would hide this one
  that's a keeper weight
  the weight of destiny
  this pack has lore
  there is SOMETHING in there
  the scale approves, rip it
  rip the heavy one, now
  we have a heavy hitter
  that's the extra ink from the rare, I swear
  the extra ink theory is real
  heavy pack = good pack, science
  the gram gods smile
  something dense is hiding in there
  maybe it's just humid in there
  or it's a Mox
  it's a Mox, it's always a Mox
  or a basic land and a dream
  the dream weighs more than the land
  I believe in heavy
  hope weighs {grams} grams
  heaviest pack of the session
  the scale went up and so did my heart rate
  oh we're so back
  the scale says yes chat
  big rip energy
  the rare has entered the chat
  heavy packs only from now on
  it was heavy, so it's good, that's how science works
  heavy pack, light wallet
  the weight of a thousand dollars? maybe
  don't get your hopes up (my hopes are up)
`);
L.weighLight = lines(`
  {grams} grams... light
  that's a light one
  oof, light pack
  the scale is disappointed
  light pack, the shop would have sold this to a kid
  someone already took the heavy one
  light pack syndrome
  feather pack
  this pack is on a diet
  the scale shrugged
  light as my bank account
  that's a bulk weight for sure
  the rare is skinny today
  they forgot to put the rare in
  light pack, rip it anyway, we're not cowards
  weigh less, cry more
  oh no, light
  a little light, but we've seen miracles
  light packs have hit before, I've seen it
  the light pack redemption arc starts now
  the scale is wrong, I refuse
  I don't believe the scale
  calibrate the scale, now
  I think it's the humidity
  light packs keep you humble
  the lightest pack of the session
  the scale took a point off
  a shop would have put this one on the bottom of the box
  the pack is hiding its secrets well
  light pack, big heart
  we open light packs with love too
  skinny pack energy
  everyone pray for the light pack
  light packs deserve to be opened too
  the underdog pack
  under weight, over hyped
  it's light because the land is thin, obviously
  don't judge a pack by its grams
  could still be a dual land, they're light
  I've seen a light pack hit a Lotus (I haven't)
  the scale doesn't decide our future
  light pack, last place, let's see
`);
L.weighNormal = lines(`
  {grams} grams, right on average
  perfectly normal pack
  the most average pack in history
  the scale says ¯\_(ツ)_/¯
  normal weight, could be anything
  the scale has no opinion
  dead average, the scale stays neutral
  the scale is being diplomatic
  right in the middle, love that
  no info, rip it
  the scale says you're on your own
  classic weight, classic pack
  textbook {grams}
  average weight, above average hopes
  the scale says it's a pack
  a pack, confirmed by science
  thanks scale, very helpful
  we learned nothing and I love it
  middle of the road pack
  the scale refuses to spoil it
  fair weight, fair pack
  the scale is keeping a straight face
  not heavy, not light, just right
  goldilocks pack
  the scale is playing it cool
  normal is fine, normal is good
  so the scale was a waste of time, beautiful
  we weighed it for nothing and I'd do it again
  this is the weight of a mystery
`);
L.weighWay = lines(`
  {grams}?? that's WAY too heavy
  that's not a normal weight, something's off
  that pack is way too heavy, chat I'm worried
  who put extra cards in there
  uh oh, that's resealed weight
  that's a brick, not a pack
  way too heavy, somebody's been in there
  that's thick modern cardboard weight, I know it
  modern cards are thicker, that's a resealed pack
  the scale is screaming
  no pack weighs that much
  check the seams!!
  look at the crimp, look at the crimp
  that's suspicious and I don't like it
  that's a lot of extra grams for a 30-year-old pack
  are there coins in it
  someone hid a rock in there
  red flag on the scale
  the scale is trying to warn you
  this is why we weigh packs
  the scale has saved us all
  I smell junk
`);
L.misprint = lines(`
  A MISPRINT??
  wait that card looks wrong
  is that a {kind}??
  {kind} {name}, are you kidding me
  factory error, LETS GO
  a {kind} in the wild
  I've never seen a {kind} pulled live
  the printer had a bad day and we benefit
  the machine messed up and we won
  error cards are the real treasure
  misprint collectors are going feral
  the misprint crowd just woke up
  that's a museum piece now
  quality control was on lunch break
  somebody at the factory sneezed
  that's one of one energy
  look at the edge on that, a {kind}
  chat that's a {kind} {name}, clip it
  a {kind}? that changes the price for sure
  misprints sell for silly money sometimes
  and sometimes for less, depends
  the error crowd pays big for those
  put it in a sleeve right now
  touch nothing, sleeve it
  that's going in the room, not the binder
  error card in a 30-year-old pack is so rare
  odds on that are tiny
  we just saw history
  I thought my screen was broken
  that's not my screen, that's the card
  the printer said freestyle
  the printing press freestyled
  artisanal misprint
  hand-crafted by mistake
  someone at the plant got fired for that
  someone at the plant deserves a raise
  this is better than a foil
  misprints are the original foils
  the card is upside down inside itself
  I have so many questions
  the card is having an identity crisis
  send it to VHG, they'll love the honesty
  VHG grades mistakes very honestly
  that's a crimp, the sealer bit it
  the crimp is the pack's kiss goodbye
  miscut means you can see the neighbor card
  the neighbor card is peeking in
  off-center is still beautiful
  an ink smear is just extra art
  bonus art, free of charge
  this is why we open packs
  I'm going to tell my grandkids about this {kind}
  the {kind} of the year
  misprint gang rise up
  we found a weird one
  the weird ones are the best ones
  a perfectly imperfect {name}
  I'd frame that
  museum, now
  GET THE TOPLOADER
  toploader, penny sleeve, prayer
  that card has a story
  the {kind} chose you
  error card hunters in shambles
  first misprint on stream?
  that's going in the hall of fame
  our first factory error, cherish it
`);
L.grading = lines(`
  how long does VHG take
  grading wait is the worst part
  the grader is looking at the corners rn
  I bet it's a 7
  calling 8
  calling 9, manifest it
  gem mint or bust
  it's going to be a 6 and we will cope
  I can feel the grader judging me from here
  VHG is the most honest company on earth
  very honest grading, very scary grading
  hope the grader had coffee
  hope the grader had a good morning
  grader please be nice
  the lamp is out, the surface is being judged
  centering check, hold your breath
  those corners looked crisp to me
  I saw a soft corner, I'm sorry
  the back looked clean
  how's the back though
  what about the edges
  whitening on the edges = minus one grade
  I'm sweating for a card I don't own
  the grader is arguing with another grader
  they're arguing about it, that's a good sign
  arguing means it's close to a 10
  arguing means it's close to a 3
  the sealing machine is warming up
  that's the plastic going on
  slab time slab time
  I love the plastic
  nothing smells like a fresh slab
  chat place your grades
  I've got 7 in the pool
  put me down for a 9
  8.5 is not a real grade but I want it
  half grades when VHG
  VHG should do half grades
  VHG would never, too honest
  the grader is reading the card's history
  the grader can see your childhood
  I hope ExFed doesn't lose it
  please be careful ExFed
  ExFed has one job
  I don't trust the courier
  the courier is my sleep paralysis demon
  the waiting music in my head is so loud
  grading is a lottery with paperwork
  paying to be judged, love this hobby
  the most expensive opinion you can buy
  the grader's honesty is legendary
  VHG once gave a Lotus a 2 and wrote a poem about it
  I read the VHG notes for fun
  VHG notes are better than the cards
  their notes are brutal and I love it
  "it has clearly been loved" is my favorite review
  whatever grade, it's still yours
  a 5 in a slab is still a slab
  slabs are forever
  the plastic is the trophy
  grading is the second pack opening
  it's like opening it all over again
  the second rip
  the rip after the rip
  come on, come onnnn
  grader blink twice if it's a 10
  the grader just blinked twice
  the grader has something in their eye
  breathe in, breathe out
  don't look at the progress bar
  the progress bar is lying
  the progress bar is honest, it's VHG
  this is the longest progress bar of my life
  the bar moved, I screamed
  we're so close
  almost there
  it's in the plastic
  DRUMROLL
  drumroll please
  here it comes
  I can't watch
  I'm watching through my fingers
  eyes closed, tell me when
`);
L.gradeHigh = lines(`
  {grade}!!! LETS GO
  a {grade}?! INCREDIBLE
  VHG {grade}, you love to see it
  that's a beautiful {grade}
  the grader smiled
  honest and generous today
  that slab is going on the shelf
  clip the slab reveal
  the corners were crisp, I told you
  centering king
  centering queen
  centering royalty
  a {grade} is a huge win
  you got the grade
  the grader respects the card
  that's a trophy
  that slab is shining
  the plastic has never looked better
  we're framing that
  display case worthy
  put a little light on that slab
  that's a slab for the top shelf
  grading W
  VHG said yes
  a {grade} on a card that old? amazing
  the card was taken care of
  whoever owned it before us was careful
  grade gods are with us
  best grade of the session
  I knew it was clean
  I said {grade}, pay me
  I had {grade} in the pool!!!
  pay out the grade pool
  grade pool winner right here
  I'm crying over plastic
  the plastic is crying too
  grade of the year
`);
L.gradeLow = lines(`
  {grade}... oof
  VHG {grade}, they were honest alright
  very honest. too honest.
  I've never been so hurt by plastic
  the grader was not having it
  the grader saw things
  the note is going to be brutal
  read the note, I need to suffer
  the note is going to roast it
  honest grading strikes again
  that's a {grade} and a story
  a {grade} is a grade of character
  still in plastic, still a win kind of
  low grades build character
  the card lived a full life
  it had a past
  the grader asked what it was
  should have kept it raw
  crack it and try again?
  crack it, crack it, crack it
  send it back in, VHG owes us
  the fee was more than the grade
  we paid to hear that
  we paid to be roasted
  roasted by a grading company
  the slab of shame
  the slab of honesty
  put that one in the back of the box
  we love it anyway
  loved, not graded
  a {grade} for the memories
  grading is pain
  I felt that one in my wallet
  {grade} with a nice note at least
  the note will be framed instead
`);
L.gradeMid = lines(`
  a {grade}, solid
  middle of the road, respectable
  {grade} is fine, honestly
  a sensible grade
  nothing to cry about
  the grader shrugged
  fair grade, fair price
  VHG kept it honest
  a {grade} is still a slab
  I'll take a {grade}
  middle grade, middle feelings
  could've been worse
  could've been better
  it's a real grade, the honest kind
  {grade} is a good number
  the card's doing fine
  okay plastic
  it'll look good in the box
`);
L.tierExpress = lines(`
  EXPRESS?? money is no object
  express grading, we're rich now
  the bank account felt that
  paying triple to be judged faster, iconic
  can't wait, won't wait
  speed run grading
  express lane at the honesty store
  the grader runs to the desk
  express still goes through ExFed btw
  express and ExFed in one sentence, brave
  the fast lane for plastic
  express means the bad news comes faster
  fastest heartbreak available
  we don't have time for patience
  patience is for Value tier people
  express gang
  bank says no, streamer says express
`);
L.tierValue = lines(`
  value tier, the patient route
  waiting in the long line like a real one
  value grading, the slow cooker of plastic
  saving money, respect
  budget grading gang
  the value line goes around the block
  we'll see this slab next year
  pack a lunch for the value line
  patience is a virtue and value is a tier
  the grader will get to it eventually
  the value line has a snack bar
  the cheapest way to be judged
`);
L.crack = lines(`
  CRACKING THE SLAB??
  no no no don't crack it
  crack it!!!
  CRACK IT CRACK IT CRACK IT
  you're cracking a {old}??
  the plastic, the poor plastic
  the slab never did anything to you
  resubmitting is gambling with extra steps
  you're gambling with a grade
  risk it for the biscuit
  the crack heard round the world
  the sound of a slab cracking haunts me
  gently!!! gently!!!
  don't scratch the card
  use the proper tool please
  the crack is the bravest move in the hobby
  crack and pray
  crack and resubmit, the circle of life
  the grade could go up, or down, or sideways
  this is how you get a 10, or a 3
  it was a {old}, it could be anything now
  VHG is going to look at it again with fresh eyes
  the same grader is going to see it again lmao
  fresh eyes, fresh slab
  pay the fee again, you love fees
  fee number two
  the fee is the price of hope
  second opinion time
  asking for a second opinion like a doctor visit
  this is so stressful
  I'm hiding behind my couch
  the slab was fine
  the slab was not fine, crack it
  the slab label had a typo, crack it (it didn't)
  crack crew assemble
  the crack collectors are in the chat now
  breaking plastic for science
  that slab is free now
  the card can breathe again
  the card is out of jail
  the card escaped
  freedom for the card
  the card is raw again, how does it feel
  raw and vulnerable
  rebirth arc
  slab number two incoming
  I hope the new label is better
  the new label is going to be so crisp
  back to VHG we go
  ExFed is going to carry it again, pray
  ExFed again, oh no
`);
L.crackGem = lines(`
  YOU'RE CRACKING A {old}????
  a {old}!!! WHY
  the audacity of cracking a {old}
  nobody cracks a {old}
  you only go down from a {old}
  there's nowhere to go but down
  that's illegal in some countries
  chat stop the streamer
  someone take the cracking tool away
  I'm calling the hobby police
  this is the most chaotic thing I've ever seen
  legendary move or the worst move ever
  history will judge this
  we're watching a mad scientist
  absolute madness and I love it
  a {old} cracked live on stream, I need to sit down
`);
L.crackUp = lines(`
  UP!!! {old} to {grade}
  it went UP
  the crack paid off
  crack king
  crack royalty
  from {old} to {grade}, LETS GO
  second opinion was the right opinion
  told you, crack it
  the gamble paid
  VHG changed its mind, honestly
  the grader had a better day
  fresh eyes saw the truth
  plus {up} grades, incredible
  the crack was worth it
  upgrade, upgrade, upgrade
  the slab glow up
  best crack in history
  I'm cracking all my slabs tonight
  everyone go crack your slabs (don't)
  you were robbed the first time
  justice for the card
  redemption arc complete
  the card won
  the fee paid for itself
  the {old} was a lie, the {grade} is the truth
`);
L.crackDown = lines(`
  DOWN?! {old} to {grade}
  it went down, it went down
  the crack did NOT pay off
  I said don't crack it
  you should have left it alone
  the second grader was meaner
  oh no, from {old} to {grade}
  that's going to hurt
  VHG giveth and VHG taketh away
  very honest, very painful
  the crack curse is real
  minus {down}, oof
  the original grade was a gift
  we lost a grade and our dignity
  I'm never cracking anything
  the plastic is avenged
  the slab got its revenge
  crack shame
  the card regrets leaving the slab
  should've kept the old slab
  gambling never pays (it sometimes pays)
  lesson learned (we will never learn)
  that's a classic crack fail
  the hobby humbles us all
`);
L.crackSame = lines(`
  {grade} again, exactly the same
  same grade, new fee
  we paid to hear the same thing
  VHG is consistent, gotta respect it
  the most honest grading on earth
  they gave it the same grade, legends
  consistency is key
  a whole crack for nothing
  new slab, same number
  at least the plastic is fresh
  the grader remembered it
`);
L.market = lines(`
  NEWS: {head}
  did you see the headline? {head}
  "{head}", chat what does this mean
  the market is going crazy today
  my portfolio is three binders and a dream
  financial news on a pack stream, peak
  this is why I check prices every hour
  someone in chat is day-trading cardboard
  the market moves and so does my heart
  cardboard stock exchange
  buy the rumor, sell the news
  I'm not a financial advisor but this is huge
  I'm not a financial advisor, I'm a goblin
  the ticker says things
  the market is a vibe
  prices are moving, rip faster
  rip before the prices change
  the headline is fake news (it's a game)
  headlines move prices, prices move hearts
  the old-school market never sleeps
  binder value is changing in real time
  refresh the binder, quick
  the market today is wild
  breaking: cardboard is still cardboard
  someone call a market analyst
  our analyst is a goblin
  the goblin analyst says buy
  the goblin analyst says panic
  panic buy, panic sell, panic open
  I love this economy
`);
L.marketUp = lines(`
  prices are UP today
  market is up, rip now
  up day, we're rich on paper
  our binder got richer while we slept
  up {pct} today, nice
  the market is green
  green day for old cards
  sell the duplicates today, prices are up
  the shop pays more on an up day
  what a time to own cardboard
  we love an up day
`);
L.marketDown = lines(`
  prices are DOWN today
  market's red, ouch
  down {pct}, the binder is crying
  bad day to sell, good day to keep
  hold, don't sell
  diamond binder hands
  buy the dip
  the dip is a buying opportunity
  the market will come back, it always does
  bad market, good rips?
  the binder lost value but not our love
  paper losses only
`);
L.shady = lines(`
  who is DMing the streamer
  a stranger in the DMs with a Lotus?
  that's a scam
  SCAM ALERT
  don't do it
  do it, do it, do it
  that price is too good to be true
  nobody sells a Lotus that cheap
  "estate sale" sure
  grandpa's attic strikes again
  every scammer has a grandpa with an attic
  I'd ask for pictures first
  ask for a picture with today's date
  the light test, ask for the light test
  how many stars in the username
  the username is a red flag
  the profile picture is a stock photo
  new account, no reviews, perfect
  DO NOT SEND MONEY
  sending money to strangers, the hobby classic
  there's a one in a hundred chance it's real
  it's fake, I can tell from here
  the font is wrong I can feel it
  chat we can't let this happen
  chat we have to let this happen
  for content, buy it
  for the content
  for science
  the streamer is going to fall for it isn't it
  we are about to witness a scam live
  this DM has big "trust me" energy
  "no refunds" is in the message, nice
  the seller wants friends and family payment, RUN
  that's the oldest trick there is
  I've been scammed before, it was fun (it was not)
  my cousin bought one of these, it was a sticker
  stickers on a Mox, the classic
  the DM says urgent, the DM always says urgent
  "must sell today" means must scam today
  don't click any links
  don't send any codes
  what could possibly go wrong
  everything
  everything could go wrong
  chat is split right now
  poll: is it real
  it's 10% real, those are lotto odds
  this is just a pack opening with extra fraud
`);
L.shadyBuy = lines(`
  YOU BOUGHT IT??
  the streamer bought it LMAO
  the money is gone
  the money is gone forever
  we're waiting for the mail now
  ExFed better not lose a fake card
  the most suspense I've ever felt
  I'm scared to see it
  open the envelope, open the envelope
  the envelope rip of the century
  it's like a pack but worse
  the worst booster pack ever made
  it's in the mail, it's in our hearts
  pray for a real one
  it's fake but let's pretend
`);
L.shadyFake = lines(`
  FAKE
  it's fake LMAO
  called it, fake
  it's printed on a napkin
  that's a color copy
  the font is Comic Sans
  the back is blue but the wrong blue
  the card is a sticker on a basic land
  it's literally a sticker
  the scammer didn't even try
  the scammer tried a little
  they spelled Lotus wrong
  it says Black Lotos
  that's not even the right size
  the card is shiny in the wrong way
  the scammer is laughing right now
  we got got
  we got scammed live on stream
  cabinet of shame, right now
  it goes in the cabinet of shame
  a trophy of shame
  we learned a lesson (we didn't)
  I said scam, I said it
  pay the scam tax
  the most expensive napkin
  frame it as a warning
  that's the cost of hope
  we paid for a lesson and a laugh
  honestly worth it for the content
  the scam was the friends we made along the way
`);
L.shadyProxy = lines(`
  it's a proxy, at least it's honest
  proxy lotus, playable at the kitchen table
  it says PROXY on it in small print
  the seller sold a proxy as real, classic
  it's a nice proxy though
  good proxy, bad deal
  at least we can play with it
  casual games just got stronger
  a playtest copy, for a lot of money
  it's a high quality fake, technically a proxy
  that's a printer's proxy, cute
  it's going in the shame cabinet but on the nice shelf
  the proxy is better looking than my real cards
  the most expensive proxy ever sold
`);
L.shadyReal = lines(`
  WAIT IT'S REAL??
  IT'S REAL
  NO WAY IT'S REAL
  the shady seller was honest???
  grandpa's attic was REAL
  the estate sale was real!!
  I owe the scammer an apology
  the scammer wasn't a scammer
  best deal in the history of the hobby
  we just bought a real one for pocket change
  this never happens
  this has never happened
  clip it, nobody will believe it
  send it to VHG immediately
  the luckiest stream ever
  I'm buying from strangers now (please don't)
  chat don't learn the wrong lesson from this
  the one time it was real and we were here
  legendary purchase
  the seller is going to be so sad
  the seller didn't know what they had
  it was real all along
`);
L.shadyNo = lines(`
  smart choice
  good call, it was a scam
  saved by common sense
  the streamer has wisdom
  we don't send money to strangers here
  blocked and reported, hopefully
  no thanks, too good to be true
  the scammer is crying
  the scammer will try someone else
  ignore and move on
  what if it was real though
  we'll never know, and that's ok
  the bank account says thank you
  respect the no
`);
L.remember = lines(`
  remember when you pulled {name} from {set}? I was there
  I still think about that {name}
  the {name} pull from {when} lives in my head
  {name} from {set}, never forget
  that {name} was worth {price}, good times
  I was here for the {name}, OG viewer
  the {name} pull was my favorite stream moment
  we need another {name} moment
  nothing will top that {name}
  I tell people about your {name} pull
  remember the {name}? I screamed
  {when} you pulled {name}, I clipped it
  the {name} clip still makes me smile
  my {name} prediction came true that day
  the {set} pack with {name}, legendary
  since the {name} pull I've been a regular
  bring back {name} energy
  channel your {name} luck
  we need {name} luck today
  the {name} streak, let's go again
  the {name} was {when}, feels like yesterday
  I still have the {name} screenshot
  I made the {name} my wallpaper
  I named my plant after your {name}
  the {name} pull is in the hall of fame
`);
L.remBad = lines(`
  remember that {set} pack that lost {loss}? I do
  the {set} pack that lost {loss}, never forget
  {when} you lost {loss} on one pack, iconic
  we survived the {loss} disaster together
  the great {loss} loss of {when}
  I still think about that {loss} loss
`);
L.remSlab = lines(`
  remember the VHG {grade} {name}?
  the {name} {grade} is still my favorite slab
  that {grade} on {name}, honest grading at its finest
`);
L.subs = lines(`
  new sub!
  thanks for the sub
  subbed, let's go
  just subscribed
  resubbed for the rips
  gifting a sub to the chat
  sub train
  I'm a sub now, I live here
  subbed for the emotes
  subbed for the vibes
  the sub count is climbing
`);
L.unlock = lines(`
  NEW UNLOCK
  we unlocked {unlock}!!
  {unlock} unlocked, chat
  the community did it
  milestone reached
  the subs did this
  thank you subs
  {unlock}! finally
  the grind paid off
  we earned {unlock}
`);
L.mail = lines(`
  MAIL DAY
  the mail is here!!
  package!!!
  open the box, open the box
  packing peanuts everywhere
  the peanuts are flying
  peanut explosion
  I love mail day
  mail day is the best day
  what's in the box
  the box is so taped
  who taped this, a dragon?
  use scissors not your teeth
  careful with the knife
  the box survived ExFed
  the box looks like it's been through a war
  the corner of the box is crushed, pray
  the box is soaked, pray harder
  it's dry, we're fine
  the tape, the endless tape
  bubble wrap!!! pop it
  don't pop the bubble wrap on stream (pop it)
  the peanut storm
  peanuts on the floor forever now
  the vacuum will be busy tonight
  mail day ASMR
  unboxing an unboxing
  the packaging is half the fun
`);
L.customs = lines(`
  CUSTOMS FEE??
  customs got us
  surprise tax!
  the customs office wants a cut
  {fee} for customs, ouch
  import fees strike again
  the sticker on the box says pay up
  customs is the final boss
  nobody expects customs
  the box got stopped at the border
  it was a gift, customs! a gift!
  customs doesn't believe in gifts
  pay the toll, open the box
  the hidden cost of collecting
  always check the customs fees
`);
L.museum = lines(`
  the museum is open!
  museum tour time
  the plaque is so fancy
  look at that display case
  the museum has visitors
  {visitors} visitors, we're famous
  the gift shop sells mini slabs
  museum quality slabs
  the curator approves
`);
L.magazine = lines(`
  the new price guide is out!
  the magazine roasted you lmao
  the price guide has no mercy
  the price guide called your purchases brave
  I read the price guide for the letters page
  the roast section is my favorite part
  the magazine is brutal this month
`);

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

// ---- regulars who remember ---------------------------------------------------
// Six viewers who have watched every stream and bring up past pulls from the history.
export const FRIENDS = ['kitchen_table_kai', 'shoebox_sam', 'OG_wrapper_watcher', 'rulebook_rowan', 'binder_bea_1994', 'MoxMemoryMarlo'];

// ---- subscriber unlocks -------------------------------------------------------
// Pretend subscribers come in as you open. Each milestone unlocks something for the stream.
export const UNLOCKS = [
  { at: 10, id: 'emotes', name: 'chat emotes', note: 'Chat can use the channel emotes now.' },
  { at: 30, id: 'titles', name: 'chat titles', note: 'Long-time viewers wear titles next to their names.' },
  { at: 60, id: 'kitchen', table: 'kitchen', name: 'the kitchen table', note: 'A new table look: the kitchen table.' },
  { at: 120, id: 'shop', table: 'shop', name: 'the 1994 game store', note: 'A new table look: the back table of a 1994 game store.' },
  { at: 220, id: 'dorm', table: 'dorm', name: 'the dorm room', note: 'A new table look: a dorm room floor.' },
  { at: 400, id: 'vault', table: 'vault', name: 'the vault', note: 'A new table look: a collector’s vault.' },
];
export const TABLES = { felt: 'Green felt', kitchen: 'Kitchen table', shop: '1994 game store', dorm: 'Dorm room', vault: 'The vault' };
// emotes: a word in chat like :RipHype: shows as a little badge
export const EMOTES = {
  RipHype: { g: '⚡', c: '#ffd54a' }, LotusEyes: { g: '✿', c: '#ff8fd6' }, BinderHug: { g: '❤', c: '#ff6b6b' },
  SlabSalute: { g: '▣', c: '#6fd6ff' }, CommonCry: { g: '☂', c: '#9fc5ff' }, PeanutParty: { g: '✷', c: '#ffcf8a' },
  ManaSpin: { g: '✺', c: '#8be28b' }, ExFedSweat: { g: '✈', c: '#c98a12' }, ScaleSus: { g: '⚖', c: '#d0b0ff' },
  BulkBless: { g: '☘', c: '#5fe3c0' }, GrailGaze: { g: '✦', c: '#fff3c4' }, ResealRage: { g: '✖', c: '#ff8080' },
};
export const TITLES = ['OG', 'Ripper', 'Slab Lord', 'Binder Keeper', 'Bulk Boss', 'Lotus Hunter', 'Wrapper Sniffer', 'Day One', 'Peanut Pro', 'Scale Expert', 'Mod', 'Rulebook Reader'];

// ---- the news ticker ----------------------------------------------------------
// Silly hobby headlines that scroll across the top of the page. None of them are real.
export const TICKER = lines(`
  Local collector alphabetizes binder for the fourth time this week
  Study finds old packs smell exactly like 1994
  Kitchen tables report record number of trades
  Grizzly Bears declared the most honest card in the game
  Card shop bell still rings the same, regulars confirm
  Toploader shortage feared as collectors sleeve everything
  Collector who sold a binder in 1997 says they are "totally fine about it"
  Rulebook found tucked inside starter deck, experts stunned
  ExFed apologizes for "misplacing" a package that was under a seat
  VHG grader spends full hour looking for a flaw, finds none, takes lunch
  Weighing packs: hobby tradition or kitchen science? Debate continues
  Basic land supply remains stable, says nobody
  Goblin collective votes to open "just one more pack"
  Binder pages now sold in packs of 10, 25 and "too many"
  Collector discovers old deck box, finds rubber band, weeps
  Shoebox collections rated "surprisingly sturdy" by survey
  Fallen Empires fans hold annual meeting in a phone booth
  Homelands enthusiast tips again, asks politely for Homelands
  Local game store cat sleeps on the rare case, again
  Report: commons are the heart of the game, and also the bulk
  Penny sleeves still cost more than a penny, collectors note
  Card sorting declared a valid form of meditation
  Experts agree the rare slot is "the important one"
  Sealed box spotted in the wild, photographed from a respectful distance
  Collector says they will "only open one pack", opens nine
  Packing peanuts found three rooms away from mail day
  Old card frames voted "the coziest" in reader poll
  Trade binder accidentally left at school in 1995 still missed
  Dual land owner checks binder every hour "just to make sure"
  Flavor text quoted at dinner table, family unimpressed
  Opinion: the wrapper art is underrated
  Local player still argues about banding rules
  Mana burn remembered fondly by those who survived it
  Gas station packs of the 90s remembered as "the wild west"
  Collector names cat Lotus, cat unimpressed
  Grandparent's attic yields shoebox of lands, still a good day
  Market watchers urge calm as everyone panics about cardboard
  The price guide arrives, everyone flips to their own cards first
  Rubber band shuffling makes a nostalgic comeback, sleeves horrified
  Card fair reports record crowds at the "free bulk" bin
  New study: nine out of ten collectors smell the pack before opening it
  Starter deck rulebook still the most read document in some households
`);

// ---- the price guide magazine ---------------------------------------------------
// Covers, roasts and fillers for the monthly issue. {x} blanks are filled from your collection.
export const GUIDE = {
  covers: lines(`
    The cards everyone is chasing this month
    Old cardboard, new prices
    What is hot, what is not, and what is in your binder
    The collector's issue: every price you need and some you do not
    Special issue: why do we keep opening these
    Inside: the rares that made grown collectors cry
    Prices, pulls and a stern talking-to
    Your monthly dose of cardboard reality
  `),
  roasts: {
    worst: lines(`
      A reader paid {cost} for a {set} pack and pulled {value} of cards. We have framed the letter.
      Our sympathies to whoever opened that {set} pack for {cost}. {value} back. We are not laughing. (We are.)
      Spotted: one {set} pack, {cost} spent, {value} returned. Our accountant fainted.
    `),
    best: lines(`
      Congratulations to the reader who pulled {name} worth {price}. Please stop writing to us about it.
      A {name} worth {price} came out of a {set} pack this month. We checked twice.
      Reader pulls {name}, buys nothing for a week, then opens nine more packs.
    `),
    shady: lines(`
      A reader bought a "real" {name} from a stranger for {price}. We have one word: napkin.
      Reminder: if a stranger offers a {name} for {price}, it is a proxy. Or a sticker. Or a napkin.
      Our shady seller of the month award goes to whoever sold a reader a {name} for {price}.
    `),
    fees: lines(`
      Grading fees this year: {fees}. Our grader sends thanks and a fruit basket.
      You have paid VHG {fees}. They named a coffee machine after you.
      {fees} in grading fees. Very Honest Grading, very honest bill.
    `),
    cracked: lines(`
      A reader cracked {cracked} slabs this year. The plastic industry thanks you.
      {cracked} slabs cracked. We admire the courage. We question the judgement.
    `),
    reseal: lines(`
      {reseals} resealed packs opened. Have you tried weighing them first?
      Our readers keep opening resealed packs. {reseals} so far. Keep your receipts.
    `),
    misprint: lines(`
      A reader pulled a misprint this month. The printing plant has asked us not to mention it.
      Misprint spotted in a reader's binder. Collectors have started circling.
    `),
    low: lines(`
      A VHG {grade} on {name}. The note said it all. We are still laughing.
      Our condolences on the VHG {grade} {name}. It was loved. A lot.
    `),
    none: lines(`
      Nothing to roast this month. Suspicious. Open more packs.
      A quiet month in your binder. We will be watching.
    `),
  },
  fillers: lines(`
    Ask the expert: "Should I open it or keep it sealed?" Yes.
    Tip of the month: sleeve before you celebrate.
    Letter of the month: "I opened one pack and now I have three binders." We understand.
    Fun fact: a booster pack weighs about as much as six sugar cubes.
    Reminder: the binder is the friend you make along the way.
    Poll results: 71% of readers smell the pack first. The rest are lying.
    Corrections: last month we said bulk was worthless. It is worth a smile.
  `),
};

// ---- Hearsay, the made-up feed on the left ---------------------------------------
// Pretend accounts and posts. None of them are real people or real news.
export const FEED_NEWS = [
  { n: 'Hearsay Desk', h: 'hearsaydesk', c: '#c0392b' },
  { n: 'Kitchen Table Times', h: 'kttimes', c: '#8e5a2b' },
  { n: 'Bulk Bin Gazette', h: 'bulkbingazette', c: '#2f6f8f' },
  { n: 'Old Border Bulletin', h: 'oldborderbulletin', c: '#6b4f8f' },
];
export const FEED_PRICES = { n: 'Price Weather', h: 'priceweather', c: '#2e7d5b' };
export const FEED_PEOPLE = [
  { n: 'Binder Baron', h: 'binderbaron', c: '#b8862f' },
  { n: 'Sleeve Goblin', h: 'sleevegoblin', c: '#4f8a3a' },
  { n: 'Pack Sniffer', h: 'packsniffer', c: '#a5523d' },
  { n: 'Toploader Tina', h: 'toploadertina', c: '#3d6fa5' },
  { n: 'Common Sense', h: 'commonsense93', c: '#7a7a7a' },
  { n: 'Mana Burn Mel', h: 'manaburnmel', c: '#b03a5b' },
  { n: 'The Fallen Fan', h: 'fallenfan', c: '#5b6b3a' },
  { n: 'Homelands Hopeful', h: 'homelandshopeful', c: '#3a8a86' },
  { n: 'Peanut Packer', h: 'peanutpacker', c: '#9a7b3a' },
  { n: 'Grade Nine Gwen', h: 'gradeninegwen', c: '#5b4fa5' },
  { n: 'Basic Land Fan', h: 'basiclandfan', c: '#6f8f2f' },
  { n: 'Wrapper Keeper', h: 'wrapperkeeper', c: '#8f2f6f' },
  { n: 'Shoebox Sam', h: 'shoeboxsam', c: '#a56f3d' },
  { n: 'Kitchen Table Kit', h: 'kitchentablekit', c: '#3d8f5b' },
];
export const FEED = lines(`
  Opened one pack tonight. Smelled it first. No regrets.
  Sorted my commons by colour, then by art, then gave up and had a snack
  Hot take: the land in every pack is the real chase card
  My binder has a page just for cards I like the art on. It is the best page.
  Pulled a rare I had never heard of. Looked it up. Still never heard of it.
  Somebody please tell me why I keep buying packs of the set I have the most of
  Just alphabetized my bulk. Do not ask me how long it took.
  New sleeves smell like hope
  If you open packs at the kitchen table you are legally a historian
  Traded a common for a common. Both of us left happy. This is the hobby.
  My cat sat on the binder again. Grading it a 10 for comfort.
  Every pack is a tiny time machine and I will not be taking questions
  Today I learned the wrapper is half the fun
  Pulled the same uncommon three packs in a row. It wants to be friends.
  Anyone else keep the empty wrappers? Asking for my drawer.
  My hit list is 40 cards long and I have pulled zero of them. Living the dream.
  Small win: finally finished a full page of one set
  The quiet part of a pack is the commons and I love them anyway
  Binder pages are the slowest, happiest kind of puzzle
  Rip, sort, sleeve, repeat. Weekend sorted.
  Showed my binder to a friend. They said wow. I am framing that moment.
  I do not need another booster box. Me, ordering another booster box.
  Pulled a basic land with a lovely sky on it. Top three pull of the night.
  Someone made a playlist for opening packs and it is perfect
  Fallen Empires again tonight. Thrulls everywhere. Happy anyway.
  Homelands pack tonight. Somebody in chat would be proud.
  My slab came back a 7. I am choosing to love it.
  Sent a card off to be graded and now I check the mailbox like it owes me money
  Reminder that the best card is the one that makes you smile
  The rare slot is a slot machine for joy
  Bought a box. Opened it slowly. Made it last all week.
  Fun fact: nobody has ever finished sorting their bulk
  My toploaders have toploaders now
  The more packs I open the more I like the art and the less I check prices
  First pack ever was a Revised booster. Still remember the smell.
  Today's goal: one full page in the binder. Today's result: two pages and a nap.
  Hearing the wrapper crinkle is half the reason I open packs
  Who else reads the flavour text out loud?
  Hit of the night was a common I had wanted for years. Feels great.
  I would like to thank the pack for the land. It was a nice land.
  Collecting tip: put the card you love most on page one
  Starter deck opened. Rulebook read. Feeling like a kid again.
  Somebody pulled a big one in the store today and the whole room cheered
  My binder is full. Time for a second binder. This is how it starts.
  If you hear a cheer from my place it is just a foil-free rare
  Weighed a pack today just for fun. It weighed exactly one pack.
  The wrappers from 1994 have the best colours, do not argue with me
  Opening a pack with friends beats opening ten alone
  My grading strategy is hoping
  I keep one pack sealed in a drawer just to look at
  Pulled a card with a typo once. Never felt so lucky.
  If a pack has three of the same common is it a set or a sign
  Spent the evening reading old card text. Ten out of ten evening.
  The art on old cards looks like it was painted by someone having fun
  I sleeve my basic lands. I regret nothing.
  My hobby is the five seconds before the rare is shown
  Just found a card I forgot I owned. Christmas came early.
  Not a single rare in my last five packs that I wanted. Still smiling.
  Sorted cards with my niece today. Best helper ever.
  My shop let me open a pack on the counter. Whole line watched.
`);

// ---- Round 17 -------------------------------------------------------------------
// Chat when a card from the wishlist turns up. {name} is the card.
export const WISH = lines(`
  THE WISHLIST CARD
  {name}!!! IT'S ON THE LIST
  NO WAY. {name}. THE ONE YOU WANTED
  wishlist hit wishlist hit wishlist hit
  CROSS IT OFF THE LIST
  I literally screamed
  the universe heard you
  {name} finally came home
  MANIFESTED
  this is the best day of the stream
  someone check on the streamer
  WE DID IT CHAT
  i'm framing this clip
  {name}!!!!!!!!
  the list worked. make another list
  I KNEW IT WAS COMING
  pack gods are listening
  update the wishlist live on stream
  {name} off the wishlist, into the binder
  chills. actual chills
  how many packs did that take
  that's a sleeve AND a toploader card
  ok I'm crying a little
  clip it clip it clip it
  told you to write it down
`);

// The fake 1990s forum. Thread titles and replies use {set}, {name} (the best card),
// {price}, {value} (the whole pack) and {cost} (what the pack cost).
export const FORUM_BOARD = 'The Old Mana Boards';
export const FORUM_USERS = [
  { n: 'DragonMage1994', j: 'Mar 1996', p: 4812, sig: 'Trading Shivans. No lowballs.' },
  { n: 'xX_ManaLord_Xx', j: 'Jan 1997', p: 233, sig: 'my deck is better than yours' },
  { n: 'OldBorderPurist', j: 'Nov 1995', p: 9120, sig: 'If it is not black bordered I do not want it.' },
  { n: 'Price_Guide_Pat', j: 'Aug 1996', p: 2077, sig: 'Prices from the back of the magazine, page 41.' },
  { n: 'BasicLandBob', j: 'Feb 1997', p: 58, sig: 'Mountains are underrated.' },
  { n: 'SkepticalSam', j: 'Jun 1996', p: 1650, sig: 'Pics or it did not happen.' },
  { n: 'ModeratorMo', j: 'Oct 1995', p: 15002, sig: 'Read the rules thread before posting.' },
  { n: 'KitchenTableKing', j: 'Dec 1996', p: 512, sig: 'Friday nights, my place, bring snacks.' },
  { n: 'ThrullCollector', j: 'Apr 1997', p: 311, sig: 'Fallen Empires is a perfect set. Fight me.' },
  { n: 'AnteRuleFan', j: 'Sep 1996', p: 774, sig: 'Playing for ante since day one.' },
];
export const FORUM = {
  title: lines(`
    Did someone really just pull {name} from {set}???
    {set} pack opened, {name} inside. Discuss.
    OPENING REPORT: {set} booster, {name}
    is {name} worth {price}?? serious answers only
    Just saw a {set} pack opened. Long post.
    {name} pull, real or fake?
    Opened {set} at a cost of {cost}. Was it worth it?
  `),
  op: lines(`
    So I just watched this. {set} booster, and the best card was {name}. Price guide says {price}. Thoughts?
    Pack cost {cost}. Cards inside add up to {value}. Somebody explain the math to me.
    Long time reader, first time poster. {name} out of a {set} pack. Is this good?
    Opened a {set} pack tonight. {name} on top. My hands are still shaking.
    Not bragging but {name}. From {set}. Tonight. That is all.
  `),
  reply: lines(`
    nice pull
    Pics or it did not happen.
    {name} is overrated. Fight me.
    Back in my day a {set} pack cost the same as a sandwich.
    {price}?? My price guide says half that.
    My price guide says double that. Which guide are you reading?
    Congrats! Sleeve it NOW.
    I opened ten {set} packs and got nothing. This thread hurts.
    Mods, can we get a pull thread sticky?
    You should have kept it sealed. {cost} for a pack and you OPENED it?
    Opening it was the right call. Packs are for opening.
    lol {value} in cards from a {cost} pack
    The art on {name} is so good.
    Trade you three Grizzly Bears for it. Final offer.
    This is why I play Fallen Empires. No stress.
    Is the corner bent in the pic or is that my monitor?
    Please post a scan. My modem is fast, I can take it.
    Can confirm, my cousin pulled the same thing once. Maybe.
    I've been collecting since Alpha and I have never seen that.
    {name} in a binder is a crime. Toploader minimum.
    Everyone in this thread is wrong except me.
    Moving this to the trading forum. Again.
    Wow. Just wow.
    This is the kind of thread I joined for.
    Stop posting pulls, you're making me buy packs.
    What was in the rest of the pack though?
    Reply to keep this on the front page
    bump
    +1 to everything above
    The smell of a {set} pack is worth {cost} alone.
  `),
  mod: lines(`
    Thread locked. You all argued about {name} for 14 pages.
    Please keep it friendly. It is a card.
    Moved to Pulls and Trades. Read the rules.
    Reminder: no selling in this forum. Yes, even {name}.
  `),
};

// Lyle, the regular at the card shop counter. He is not a bad guy. He just
// thinks every trade he offers is fair, and he has not washed his hoodie this month.
export const LYLE = {
  hello: lines(`
    Oh hey. Didn't see you come in. I'm always here. This is my spot.
    Hey. Hey. Come here. I have a proposition.
    *a smell of cheese puffs and old carpet drifts over*
    You've got that look. The look of someone with a good card.
    Before you say anything, hear me out.
  `),
  offer: lines(`
    I'll give you {junk} for your {name}. That's a good deal. I checked.
    {junk}. For the {name}. Take it or leave it. Please take it.
    Okay okay. {junk}, and I'll throw in a handshake. For the {name}.
    My final offer for {name}: {junk}. My mom says it's fair.
    {name} for {junk}. Trust me, I've been doing this since 1993.
  `),
  junk: lines(`
    three Grizzly Bears and a slightly damp Island
    a Forest with a coffee ring on it and my lucky d20
    four Mountains and half a bag of cheese puffs
    a Plains, a Plains, and another Plains
    two Thrulls and a coupon for a free soda that expired in 1998
    my second-best Swamp and a high five
    a rubber-banded stack of commons I haven't looked at
    one Scryb Sprites, slightly chewed, and a cool rock
    a binder page of lands and the last slice of pizza
    my old dice bag, it still smells like the dice
  `),
  yes: lines(`
    YES. Pleasure doing business. Don't tell the owner.
    You won't regret this. Okay you might. But you won't.
    *wipes hands on hoodie* Deal.
    That's going straight in my trade binder. My good one.
  `),
  no: lines(`
    Your loss. I'll be here. I'm always here.
    Fine. FINE. I'll ask again in five minutes.
    You'll be back. They always come back.
    *sniffs* Rude.
    Okay but think about it. The pizza is still warm.
  `),
  empty: lines(`
    You've got nothing I want yet. Open some packs. I'll wait. I always wait.
    Come back when your binder has something shiny. Not shiny shiny. You know what I mean.
  `),
};

// ---- Round 19: trolls and the mods who time them out, the sleeve sponsor, the rival ----
export const TROLLS = {
  names: ['pack_hater_9000', 'ripsucks_lol', 'commonenjoyer', 'not_a_bot_honest', 'islandonly', 'boring_stream_42', 'actually_its_fake', 'backseat_ripper'],
  lines: [
    'these packs are weighed, everyone knows it', 'boring. open a modern pack', 'that card is fake, trust me, I can tell from here', 'skip the commons, nobody cares',
    'this stream is mid', 'I have seen better pulls from a cereal box', 'you are opening it wrong', 'first! (it is not first)', 'my cousin works at the factory and says these are all Islands',
    'L stream', 'rigged', 'imagine paying for cardboard', 'sleeves are a scam', 'pretty sure that rare is a common in disguise',
  ],
  mods: ['ModSquad_Bea', 'ModSquad_Jun', 'BinderBouncer', 'TheModerator', 'SleeveSheriff', 'CommonSenseMod'],
  lengths: ['10 minutes', '30 seconds', 'an hour', 'one whole pack', 'until they learn to sleeve'],
  chat: ['o7 mods', 'thank you mods', 'BYE', 'mods doing the lord\'s work. the sleeve lord', 'get bonked', 'the mods are faster than the shipping', 'ty mod', 'banished to the bulk bin'],
  vote: ['{a}!!!', '{b} {b} {b}', 'OPEN {c}', 'voting {a}', '{b} or I unsubscribe (I will not unsubscribe)', '{c} for the culture', 'it has to be {a}', 'chat is wrong, {b}'],
};
export const SPONSOR = {
  name: 'Gleamguard Sleeves',
  tags: ['Sleeves that fit like a hug', 'Protect your cardboard', 'Now in 40 colours, all of them beige'],
  reads: [
    'Gleamguard Sleeves: your cards deserve better than a rubber band. Use code RIP for a pretend discount.', 'Before this rip, a word from Gleamguard. They make sleeves. They would like you to buy sleeves. That is the whole message.',
    'Gleamguard Sleeves are so smooth that the cat slid off the binder. The cat was not hurt. The cat was offended.', 'This pack is going straight into a Gleamguard sleeve. Probably. If it is good. If it is an Island, into the pile.',
    'Gleamguard: the official sleeve of people who say "it is an investment" out loud.', 'Gleamguard Sleeves, now with 3% less static. Your cards will thank you. Cards cannot talk. Yet.',
  ],
  chat: ['SLEEVE AD', 'code RIP lol', 'I already double-sleeve, Gleamguard', 'take my money (pretend)', 'gleamguard gang', 'beige is a colour, I will allow it', 'the ad read was better than the pack', 'skip ad'],
};
export const RIVAL_CHAT = {
  user: 'QuillPullsPower',
  lines: [
    'nice pull. I had two of those last week', 'cute. my binder has that card in three conditions', 'is this the stream where the packs are worse than mine', 'I pulled that already. twice. with more viewers',
    'GG I guess. a small gg', 'interesting set choice. bold. wrong but bold', 'congrats!! (I have one in a 10)', 'brb opening the same pack to show how it is done',
  ],
};
