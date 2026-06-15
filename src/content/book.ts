export interface Chapter {
  slug: string
  title: string
  content: string
  section: string
  sectionSlug: string
  specialEffect?: 'leaves' | 'stars' | 'birds' | 'petals'
}

export interface Section {
  slug: string
  title: string
  chapters: Chapter[]
}

const beginningContent = `Can thou see? Can thou see nought? For heart's visions thou see.
Can thou feel? Can thou feel nought? For heart's sorrows thou see.
Come let us dance, for i show thou the way beautiful a dance can be.
Come let us hear songs of nature, and let us be who we are.

Neither a path nor a secret. Beyond theories. Nought a prescription. Nothing to teach. And nothing to know. As you know what you had to know. As you heard what you could hear. As you touched what you could touch. Now you've come here, reading my heart, nought because I gave to you, rather as life bestowed upon you, life knew you needed me.

You may only know what you seek to know, and nothing of what I say will become yours. The time may come, when you will know thyself. Can you nought see nature guides thou? Thus today's unknowing may become thou thrist as you know.

Let yours heart guide you. Let silence speak for you. And let shadows show you the way.

read thy book as nought thy but thou, for thou heart's chambers opens when nought thy, nought to quarrel, nought thinketh who thy is, for thy spoke through heart, for the heart of thou there is

nought philosophies can comprehend thou hearts, nought hearts can conceptualize thou theories, thus beyond theories there's art, that touches soul of thou heart, look from thou heart as given by thy's heart`

const insightsChapters: Chapter[] = [
  {
    slug: 'o-man',
    title: 'O man',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `You came here for answers, and all I know that you shall know.

Look son, nought knowing where, you shall know, where to see, when the time comes.

Look son, you came to me, you shall know, nought you but life, who helped you reach me.

O man, you shall know, you may never seek answers once you know.

O man, you shall know, yours seeking, and yours knowing, can never be mine.

O man, you shall know, mine wisdom, and mine knowing, can never be yours.

O man, you shall know, in the depths of your fears, lies your deepest desires.

O man, you shall know, you are here for a reason, and you will never know.

O man, you shall know, it was never you and it will never be.

O man, you shall know, someone knows you all, beyond you.

O man, you shall know, someone guides and shows you.

O man, you shall know, when you shall have no choice.`
  },
  {
    slug: 'rose',
    title: 'Rose',
    section: 'Insights',
    sectionSlug: 'insights',
    specialEffect: 'petals',
    content: `Rose, blooms of green petals, a beauty of utter fragrance.

Rose, liveth of water and sun, feeleth of love and sorrow.

Rose, nought talks, nought does, yet peaceful as he let be.

Rose, thou is, as a child is, beyond words, utters love, can we be.`
  },
  {
    slug: 'life',
    title: 'Life',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Life, beauty of land, wonders of sky, pure oceans, as thou appears.

Life, as he flashes by eyes, as forms appear, what thou is nought.

Life, as a sacred word, triggers all thou unexpressable knowing.

Life, as a flowing energy, shares thy songs, what untrue of thou life?

Life, as one liveth his truth, what expression can thou be wrong?

Life, nought be words, nought be theories, all thou breathes.

Life, nought wrong, nought right, as causation it is.

Life, compareth nought as he nought lived thy life.

Life, as beautiful as rose, as we feeleth all it is.`
  },
  {
    slug: 'artist',
    title: 'Artist',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Artist, feareth nought, careth nought of the world.

Artist, worries nought, of thou thinketh of he.

Artist, expresses he, a heart beyond words.

Artist, lives his art, thus becomes art.

Artist, knows thyself, as thy art.

Artist, rests as art, thus he lets all be.

Artist, seeks nought belonging, as thou validates he.

Artist, rejoices heart, as thou rejoices of thy art.`
  },
  {
    slug: 'true',
    title: 'True',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `True, nought becomes what is, nought seeks what he is.

True, thou heart, beyond time, causation, space.

True, nought here nought there all same for he.

True, neither proved nor disproved, thus true.

True, all silence, inner voice wispers thou.

True, feeleth of child, as he dances within.

True, nought a saint, nought a master knows.

True, who uses mind, nought mind uses he.

True, beyond knowledge, beyond all it is.

True, neither false nor nought false.`
  },
  {
    slug: 'empty',
    title: 'Empty',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Empty, as all energy oneth, nought creates, nought destroys.

Empty, nought ceases, nought passes, forever exists.

Empty, undivisible nought, all merges as nought.

Empty, changeth all forms, nought dies.

Empty, as existing nought truly exists.

Empty, as appearance as forms all is.

Empty, as I am, no body no mind thou is.

Empty, as limitless, as infinite thou is.

Empty, all conceptions, zero as it is.

Believeth nought on empty, for all thou believeth empty.

Thinketh nought on empty, for all thou thinketh empty.

Know thou empty, as thou feel all empty.`
  },
  {
    slug: 'possesses',
    title: 'Possesses',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Who possesses thou? Am I sunset or who.

As I see a rose, I say lovely, then who possess thou?

Can I never possess rose, thus rose possessed me.

Can I never seduce nature, thus possessed me, dissolved me from me.

What feels what? a presence, a feeling, yet unexpressable possession.

Who possessed who? Mirror or me. I became the mirror or the mirror became me.

Who possessed who? Mind or me. I possess the thought or the thought became me.

Who possesses thou? What I possess, I claim mine? Then Is anything truly ever mine?

When me not, then me possessed. When me as that, then me possessed.

When me is all, then I possessed. I am totally possessed, thus nothing to possess.

To possess, to have something, be a fear of losing it, thus one suffers.

To be possessed as emptiness, beyond self, be two nothings become one.`
  },
  {
    slug: 'a-leaf',
    title: 'A Leaf',
    section: 'Insights',
    sectionSlug: 'insights',
    specialEffect: 'leaves',
    content: `A leaf as he withers, utters sound of beauty, as he leaves the tree in elegence.

A leaf that withered, that alone softly, was all the tree, yet the tree remain quiet.

A new leaf came as old leaf withered, such simple thou life, are we nought life?

Are we nought a leaf? When we wither, become old, why be afraid?

Be a leaf, look a heart, follow thou nature, listen thou voice, call thou mother, guides thou all.

A leaf takes what mother gives, nought he asked himself, why we ask then sir?

A leaf enriched the tree, himself free of all sorrow as he let pass all thought.

A leaf may wither, unafraid as he knew his heart may nought wither.

Wither thou beliefs as thy wither thou deepest fears.

A leaf giveth his all, yet nought he asked the tree.

A leaf reflected of sun's rays, enriched his shinning glow.

A leaf, as he breeze, pure devotion he is, pure silence he is.`
  },
  {
    slug: 'thy-love',
    title: 'Thy Love',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Beauty thou eyes of beholder, as he sees thyself from thou, as he feels from thy heart.

Beyond conception thus scared love, a divine feel that exists for us, sages and saints came and went, none could comprehend thy love, befriend me as thou look from heart.

Love, as fragrance of rose as thou smell, as dance of fish as thou feed, as dogs who care as thou care, as bliss of leaf bliss as thou waters, thus love appears.

Love, when thou shine as me, and thou suffered as me, as our hearts are we, thus no me.

Love, abides me as you, thus gives no choice.`
  },
  {
    slug: 'love-thou-all',
    title: 'Love Thou All',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Scared love, a reason to wake, a sunrise to see, loved ones to meet, and god to pled.

Scared love, sees oneth eyes, oneth feel, fades me as all he.

Selfless love, as mother holds child's finger, gives all she is.

Selfless love, undistorted as free of thou hold, lets goes who goes.

Burden a love, who longs to love as he loveth all.

Burden a love, who longs for thou as he does all.

Hate o love, as finishes thou comes as love and grief.

Hate o love, feels empty as he goes, longs and holds.

Divine o love, gleams compassion as one sees all whole.

Divine o love, one sorrows as they grief, one smiles as they feel.

Bliss o love, rests deeply our hearts, shines courage for all.

Bliss o love, his sorrows fades in thou, he rejoices as thou feel.

Worldly love, nought needs, yet nought possesses.

Worldly love, becomes a reference, as water flows forever.

Rose o love, as he touches, all becomes pure love.

Rose o love, nothing fearth, lets all be.

God o love, as sees everything is he.

God o love, as sees everyone is me.`
  },
  {
    slug: 'o-mother',
    title: 'O Mother',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `O mother, do thou love me?

O child, I see thou as roses of fragrance and hear thou as melodies of song.

O child, as sun and a star, loveth disappears beautiful thyself in thou eyes.

O child, thou sorrows be mine, thou smiles be mine, thou dance be mine.

O child, nought I hate, nought I want of thou, nought I fear, nought I hide of thou.

O child, thou love flows my veins, all I touch comes thy love.

O child, cause I see of thou sorrow, sadness of thou eyes.

O child, she is thou, and thou is she, all is one, so let all be.

O child, thou the world, and the world is thou, fades thy.

O child, loveth thy or nought, heart thy forever beat for thou.

O child, care forever be thou, nought hurt I let thou be.

O child, loveth be by thou side, loveth shines thou.

O child, loveth our forever, for loveth nought dies.`
  },
  {
    slug: 'loveth-means',
    title: 'Loveth Means',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `love nought word nor as thou thinketh, for love nought logic he who comprehends analogic, let mind fight minds, let he say he knows love, let he say he knows he, for words he may utter, toucheth nought thou heart, though vivid images appear, as words thy points thou fear, for feeleth as word love, beyond words thou say, same it is to say, what thou life may

seek nought love thou are, come as love, go as love, so be love, for love shineth thee, as thy be void for all comes as he, he alone nought as he sees, he may alone rejoice as he feels

loveth thyself he says, nought knows who thy is, for who knows thy nought says thy, for thy nought without thou, thus thy becomes thou, for thou appears others, thus all thou thy, for who thou who thy, when thou becomes thy

loveth a girl, loveth mother, thus thy grieve when thou disappears
loveth of thy nought fades, thus thy relieves as thou appears

loveth comes as hate, and hateth goes as love, when thy possesses thou, thus claims thou as thine, thus fearth thy, when thou disagrees thy

loveth comes as love, and hateth goes as hate, when thy becomes thou, thus for thou he is thine, nought thy as thou appears, thus loveth thy, when thou agrees thy`
  },
  {
    slug: 'freedom',
    title: 'Freedom',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `free thus nought who longs being free, free he or nought all thou mind's play, for mind that thinketh comes of game, free who thinketh nought nor longs again

free thou who thinketh nought be free, free thou nature be what is, see a mirror beyond thou image, look as thou heart beyond mind's game

he free yet thinket he not free, he longs being free from chains he sees, he broke free who made who he is, yet says nought he free

can he set men free, for who himself nought free, who longs others to free, himself bonded from others need, he sees nought what free, a beautiful conception he has, he thinketh he knows, of what free means, thus he nought free

for he can be free, who nought longs others to free, for he nought can free who nought eyes own belief, for he nought can free who nought smells own longing, for he nought can free who nought knows thyself

for he can be free, who smells nought his senses, sees nought thyself as he thinketh, for he can be free, who liveth nought for he alone, rejoice as he loveth all he, for he nought he but he space, he sees nought yet says to know he

a world be a cave, as thou shadow thy sees, believth be truth, as thy sees thou says know, so as thy breathes, sense thee makes, of what nature says, laws thy appear a shadow, we say rejoice thy way

he who says he free of cave, nought then freeth he, for a cave ends nought as appears, thus was nought a cave, home thus he nought escape, thus a home is as appear, says then he free of home, blindeth he who say

free thou long to be, from pain thou feel, free thou long to be, from chains you feel, as thou nought free of bliss, as thou nought free of walk, free as thou say, an falsy thou may face, thus all paradox, nought free be

he who knows thou nought free, for free thee when he withers, a leaf says he chained a tree, thirsts of water, dries of light, sees nought he free till he withers as he, thus thinketh nought a leaf, for he knows nought he free

free as thou say nought free, free for nought from, thus thou forgets one free, when free comes as thou need, for who thinketh nought free unfree, neither fears nor rejoices of unfree, yet frees oneself for heart knows thyself, for whom he free`
  },
  {
    slug: 'dream',
    title: 'Dream',
    section: 'Insights',
    sectionSlug: 'insights',
    specialEffect: 'stars',
    content: `Whats real? For that unreal; never can we ever know. Causation on which all appears seems to be unreal. This or that; neither am I; for that all appears. For what begins and ends cannot be caused; hence unreal. What we say; effects of cause; as cause isn't real; so all effects unreal.

Subject a illusion; for all that we bear. Look in mirror, who am I? That the seer. Neither seer nor seen. Who's being seen? For how I know I exist; for all seen unseen.

All dreams unreal. Thus wake unreal. Then am I God's dream? Subject's mind to cosmic mind; all seems unreal. For if soul exists; then not mine. Universe's soul there. As they appear unreal; even then I care.

Who's who that sleeps deep; neither dreams nor wakes? That isn't alive nor dead; for that wakes and sees; Who's who that feels both dreams and wakes; disappears as deep sleep? Wakes again; alive from dead or dead from alive. If none real; Who's who then that's real?

Mine dream or theirs dream. Who's who that dreams? As they move and I see, then I feel a dream. They see me not as me but as they like to see. For I am theirs dream as long as they wish to see.

Theirs smile made me smile. Theirs sorrows be mine. I feel this unreal even as I dream. Why do duty for all mere dream? I do feel love even as I dream.

Who reborns who dies; mind never sleeps? When it slept I felt; I am all there is. I dream of a king as me then wakes, feels all unfelt. Neither grieves nor sad; for all mere dream.

If the world was a dream; mine sorrows be a dream. Why cling to desires when nothing remains I feel? What appears as usual never seems to be real. As the night when comes sees a rope as snake appears unreal.

I dream of you; you dream of me; all fantasies indeed. I am water. I am fire. I dream of all as me. What I see I become; I am then a dream. What I feel isn't there; nothing but a dream.

In you, I see me. In you, there is mine dream. Of what dream I'd like to have? That thought itself a dream. What do I choose then when mind; a dream. All that happens on its own accord; I accept all as a dream.

I laugh, I smile, on mine dreams. That I dream within a dream. What is mine anyway, as I do good deed. I cry, I grief, on what I love. For mine love; a reason to live; even that appears a dream.

I laugh, I smile again, for all I love is me. Even me isn't me. I am love as I dream then I do good deed. A simple law, that I know, all good indeed. I cry, I grief again, for why do I dream? I suffer, as they suffer, even that appears a dream.

Of whats laugh? Of whats cry? That I feel. Even that appears to come because I dream. Mine wants, a dream. Mine griefs, a dream. Finally, I rejoice in how I feel.

Deem that I, a gleam. Worlds a theme, as I dream. So be water's stream. See the supreme, nothing to scream. So agleam, as you dream.

What's sin? What's non sin? There's no where to go. Here or there. Up and down, all a dream. What's truth? What's not? For all appears unreal. Seek truth and see yourself, all to be a dream. Know not; for all knowing a dream. Claim not; for one who claims a dream.

For dreamer made the dream. A very long dream. What he does, he becomes; nothing but a dream. All thoughts, all beliefs, all knowing, a dream. To ignore and rejoice is also a dream.

What to do and what not; for all mere dream? Give to the dream; for your dream. For your dream's never your dream. Be the dhamma and seek peace, as you dream. For chaos does nothing, but destroys your dream.

Be a beam, raise your esteem. What's to worry of a dream? For the shelter you take, clothes you wear, rejoice in that feel.

Be a sage, as you wish. Do not harm your dream. For only if that not causes you to bleed. Of whats your wish? Even thats a dream. Sage or not; there's nothing to greed.

Life's beautiful. Here or there, wherever it takes. Grow your seed as you feed, the world of your dream. Flow as water; be still or be a wave; whenever in need.

See screen of a mirror as mirage of your dream. See the light as a blind; hear the music as a deaf; as you write your dream.`
  },
  {
    slug: 'dhamma',
    title: 'Dhamma',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Perception or recognition; all made by heart. Heart the unconscious mind; remains incomprehensible all the same. Guides who we say heart. Speak not of untruth; unaware of that heart; pain may follow. For the heart is wise enough; that leads towards peace. Act with heart. Give to the world that you wished to have. Ignored heart then lets pleasure pull you as a fox who pulls the cart of your conscious; suffering then follows.

Supreme ruler, the heart is. Surrender yourself. See calmness arise. Let the heart become the guiding light; happiness then follows. Let it become your shadows, never will you feel alone.

For when you attach yourself; to other's deeds. Of what happens to you. Then hatred and anger arises. Let things happen of its own accord. And let self dissolve as mere dream. For the self is neither the mind nor the body.

Those who remain unattached. Those who understands the cause of their deeds. As other's suffering seem similar to you. Only compassion remains then. For they themselves are helpless. For an unwise man can do nothing; But live on its own beliefs. Thus our hatred is stilled.

Hatred yet never dispelled hate. Only non-hatred does. Of what that we call love. Only love dispells hate. This an eternal Truth. For Truth always prevails.

You too shall pass one day. Knowing that; how can you quarrel ? Those who don't realize this, remains in hatred. But those who do, never quarrels for their fate. For everything is Impermanent. And everything shall pass one day.

Maya of the world. Of the dream that we are living. Those who remain attached to that dream. And live for the pleasure of themselves. Remains weak and lazy. As the wind who breaks a weak tree.

The dream world does not affect those who does not seek mere satisfaction of the senses of the mind. Those who live a balanced life. Those who understand the effects of their deeds. Lives a life full of energy and peace. Maya then cannot touch the man who is strong as the mountain forever still.

One who does not understands the truth of his own being. One who not sees self control as necessary to not cause harm to other beings. Does not deserves the fruits that are given to him by nature as birth's will. For he returns nothing of the nature given to him.

One who speaks the truth and acts with his truth. And lives not by the mind. For he understands he is not the mind. One who understands the laws and the dharma. Truly deserves the fruits of being.

When things unnecessary are seen as necessary. For they are the clinging of the mind. The mind convinces you to see then the necessary as not. Then the convincing becomes the wrong resolve. Wrong that does not bring harmony to nature. And disturbs the peace.

Those who do not cling to the mind. Those who see the truth for themselves. As obvious as all there is. Sees the necessary as necessary. And does their duty as a right resolve.

The mind who has not understood his inert nature. The mind which seeks sensory pleasures. So the man who could not see his deeds to be entirely his. So the man who believes his dreams to be his. Like a home whose walls are weaks where rain sweeps.

Passion thus desire does not hold to one who sees. His deeds. His beliefs. Who masters his mind. So becomes a home whose walls are strong where rain never sweeps.

As a thief who grieves and hides his own loot. Never he wanted to be looted himself. He grieves of his wrong doing. Of what he never wanted himself to be.

Of what can harm you. When your deeds are pure. And the intentions themselves. One who does right doing not for self but of the world. Lives with happiness all times for he never griefs.

He remains in sorrow. For he knows he's done wrong. Yet never accepts his deeds. Troubles here hereafter. To the wrong doer he believes. With troubles he made himself; he may go hell; troubling all the more.

He remains in love. For he knows he's done good. Deserving he feels of all he has. Yet believes in his good deeds. With delight he feels himself; he may go heaven; feeling delight ever more.

Of what you know you may never do; like a headless man you become. One day your life may become a lie as you lie to yourself that you'd never overcome. Who keeps looking at others deeds but never of his own. Who does not performs his duty never enrich others life.

Nothing is superior than the universal dhamma. To that we all recite upon. Whose mind lives in silence. Who neither clings of passion nor believes himself to be the mind. Only he who performs his duty enriches others life.`
  },
  {
    slug: 'enlighten',
    title: 'Enlighten',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `Enlighten thus the essence of knowledge; for in everything there is knowing; knowing is opposed to unknowing; that ignorance; then enlightenment is simply non ignorance.

Non ignorance is thus to see the essence; to see life as it is; to do what has been presented to be done; without yourself doing anything at all; without yourself worrying at all; for there's neither nothing to be ignored nor nothing to be unignored.

Non ignorance implies; neither claim nor unclaim; neither know nor unknow; neither dual nor nondual; neither to believe nor disbelieve; neither desire nor undesire.

To whom there is neither this nor that; to whom nothing exists at all; for even he himself has made himself; to whom there is neither bondage nor liberation; To whom there is neither knowing nor unknowing.

To whom neither non ignorance nor ignorance exists; To whom there is neither anything to do nor undo; To whom who neither stills the mind nor non stills; To whom who neither claims to be at bliss nor non bliss.

One who has seen unseen yet claims to have not seen.
One who is happy as he feels, tastes, smells and sees.
One who understands essence yet unclaims.

I know nought who's enlighten, when I see all enlighten.
Thus even enlightened and unenlightened feels same.

Knowledge, happiness is human's very nature.
No one can take that from you but only you.
No one can thus give that to you but you.
Only when you see there is no you.`
  },
  {
    slug: 'ignorance',
    title: 'Ignorance',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `One from the very act of listening and speaking. When we listen not to understand, but to reply. Even though we know, that other may not care less of what you say. Of what he cares is also of telling you what he knows. Rather when no one listens, does the problem of Ignorance arises.

Other from our own beliefs, thoughts and preassumptions of life. We see the world through the lens of these. Nothing of what we say or do is ours anyway. And hence we remain Ignorant of our highest needs. We suffer from the causes we create ourselves. It is the Ignorance of the Knowledge of what we are. When we rely on others for validations of beauty. When we get angry for others not agreeing to you.

And at last, the very core of Ignorance, lies the nature of what we care about. For some things, we care enough and less for others. What we do at any moment is of atmost Importance to us. Hence, In that one care of not caring everything else.

Ignorance is bliss when we function with the world. With harsh responses we get. From cultures and beliefs being Imposed to us by others. And others not agreeing to us by many regards. We do Ignore them for the criticism they gave may be from their lack of knowing.

Ignorance as we say when we feel ' I don't know '. That humbleness of Ignorance can shed a light on things unexplored. Ignorance as we say of mine arrogance ' I know it all '. Thus the egoistic one can blind you from your own knowing. That awareness of Ignorance itself is an ' Opportunity '.

When we are unaware of our unknowing. That is when we take our beliefs for granted. We argue as if we know it all. Mine domain of knowing is within that space I've Imagined.

When we are unaware of our knowing. We function through the beliefs of others. When we do not take command of our knowledge. Ignorance of Self-Knowledge is true Ignorance in essence.

When we are aware of our unknowing. That 'all I know is I know very less'. We begin to see what was missed.

When not caring is for the hatred and criticism they gave us. That Ignorance comes from the humbleness of knowing them.

With love there be no Ignorance In the world. Even if they seem to see an Ignorance, that is their knowing not identified with his. The gap is there. And others Judge him. For it is their perception and nothing of that claims to be truly his ignorance.

I'm unaware of mine knowing. And I'm unaware of mine unknowing. Unawareness of yours is blindedness. And that is arrogant Ignorance.

To being aware of mine knowing. And being aware of mine unknowing. Awareness of yours is blissfulness. And that is humble Ignorance.

Never let yours senses be of your Ignorance. Let them guide you. And merge with your reasoning.

In a nutshell, unknowing's unawareness made arrogant Ignorance, and knowing's awareness of unknowing made Humble Ignorance. Thus care not of ego and embrace the Individuality. Ignorance then is the absence of love and hence a self made mirage.`
  },
  {
    slug: 'wisdom',
    title: 'Wisdom',
    section: 'Insights',
    sectionSlug: 'insights',
    content: `let one define a rose as words, and stars as mere letters, let he taught you his fantasies, thou can never define what is, for one who ever feels, beyond dramas of mind, from a light that shines within.

let love be your sword, kill thou dragon of I, kill thou monsters of longings again, fearth not for sword a soul, who guides through again, act upon deep trust, and either kill or die, thus never let the dragon appear, neither you killed nor you saved, for your hands went their, where the sword wished away.

rain that goes, obeys the law, comes as clouds, thus obeys the law, that which remains, eternally balanced law is, for your life itself a law, our conceptions thus a flaw, live in wonder of aww, for the law simple as a jaw.

survive thou madness mind, as thou rivers guides your forest, neither a book nor any word, may comprehend your forest, bestow upon your heart, for the ways could you survive, befriend your forest not an enemy, beware of his wine, an unending maze thou forest is, neither hide nor feel lost, for thou forest is your home, let thou forest unite wordly forest, of all matter of same law, thus neither scatters nor shatters, a forest who you are.

as a tree of life who bends of winds, as a leaf of tree who withers on lands, as a rose of fragrance that bleeds, as a bird of sound that gleams, scars thou seems a beauty, such a gentle feel, neither thinks nor fear, of who he is, as they live through ages, have seen all there is, let comes that comes and let goes that goes, they rejoice in all feel.

love is thus a melodious cure for world's sorrow, and disappearance of worldly things as fire's ashes for dream's wind, a false self thus a mirror that reflects him as a conflict for heart's bleed, an empty mind thus reflects wordly things not as him, thus love may disappear your falsy ego, so be it fade away.`
  }
]

const stories: Chapter[] = [
  {
    slug: 'saint',
    title: 'Saint',
    section: 'Stories',
    sectionSlug: 'stories',
    content: `Once upon a time, rose was dancing in the breeze.

A saint felt a blissful presence of mysticism, thus discovered rose.

Saint : What do you know, rose?

Rose : As I see, less I know. As I know, less I see.

Saint : Okay. What do you believe on, rose?

Rose : I believeth not. For beliefs were never mine. I thinketh not. For thoughts were never mine. I'm sensations. And Through the world, I am.

Saint : What then is my consciousness?

Rose : Nought alone thou conscious, nought alone thou awareness. All collective life thou is, of million of years thou is. Thus all is thou and thou is all.

Saint : Why then do we give reasoning?

Rose : One hunts for a cause, as he sees a thing happen. Effects thou sees, curiously seeks for a cause. Hungry one is, without knowing a cause. Thus false causes are giveth, to quiet them all. All effects thou remain as they are.

Saint : What is the ultimate nature of reality, rose?

Rose : Infinite truth exists, as truth purely relative. What thy sees cannot be thou, as what thou sees cannot be thy. A truth has neither form nor formless, neither eternal nor uneternal, for words cease, as we say truth. Purely Infinite thus truth, as a wisdom and love of thou is. Mind blocks, thus limits, a power within thou. Awake as thou see, own longings, as thou did. One truth is whole, though it appears to be separately relative. For to know the unknowing, to see the nature of reality, know one entity as all entity. Small as a atom, to thou being universe itself.

Saint : I didn't understood. Elaborate a story, rose.

Rose : Nought touch the elephant, for many men are blind, toucheth who says he knows, asks thou where he toucheth, for each blind toucheth his way, one a tail, one a ear, believeth his touch be true, nought they doubt nought they listen thou, believeth his way.

Rose : One who knows nought know, nought seek at all. For no seeking may let him know what true is for all. One humble and doubts, for he know he knows nought.

Rose : Believeth nought, as thou listeneth blind men, know for if knowing reduces thou pain, see thyself for thy knowing, as thou liveth thy pain. As all seeking ceases, when one suffers nought.

Saint : I see a new world. Still I'll see for thyself, for if it reduces my suffering.

Saint : Though I feel as life be a dream.

Rose : Thou life false, thou life a dream. Thy nought knows thou life. Who's thy to claim life? Thou nought seeks, thus remains content. Says life, a dream nought, for thou knows maybe nought, thus nought changes thou life. Dream maybe nought, thought thou appears, escapes what may.

Saint : I was blinded by illusions. O rose. What matters then?

Rose : Liveth simply, liveth thou nature, silence thou seeking. Thy knows nought says thus, thou may know nought. Abandon thou conceptions. Thou true knowing belongs thou, for answers thou knows.

Saint : I want to be a Rose like you.

Rose : Thou nought today, for thou seeks today, thus tomorrow nought comes.

Saint : Do you believe in non duality, dear rose?

Rose : Believeth thy nought. Nought that changes thou life. Though thou asked of humbleness, shall I tell thou. Believeth all thy is thy believeth nought, for nought says emptiness. Though beliefs that locked thy heart, tough as thy aware.

Saint : How can I be aware of heart's beliefs?

Rose : Nought how there is, to a sacred heart. Thou thought implies belief.

Saint : I see non duality to be eternal truth, rose.

Rose : That which nought proven nought disproven, thus truth is. What thou sees thee knows, so let be all. True that reduces thou pain. Else believeth thou, or silence thou.

Saint : Please let me know what you know about non duality.

Rose : Nought thy know anything. Though thou insist, may thy say what thy read. All thou pure conscious, all that sees. That which neither this nor that. That which ever present forever. Nought dies nought borns. Nought sleeps nought wakes. Nought thinks nought dreams. That alone all pervading, thus beyond mind's game. All senses, thus a dream. Illusion of thou mirrors. Thou nought body nought mind. Thou nought he nought a soul. Thou is all, and thou is nought. Thou all awareness, yet thou nought appearance.

Saint : Why he has many forms when he is oneness?

Rose : Liveth thy a devotional life. Liveth a expression of he. Devotion though many forms, though all reach he. All ways good, all ways divine. Thus all he does, all he is.

Saint : He gave us no choice, and he does all. Why rose?

Rose : Feeleth thou of no choice, that feeleth nought thou. Nought thou mind thou, nought thou body thou. Thou all the world, thus from the world thou is. World is he, thus thou is all he.

Saint : What is mine then rose? For why am here as thou can't find he?

Rose : Nought thy knows. Nought he knows. Thought seeks, nought thou. Thou only lives, for thou is he. Thou nought findeth thou, as he nought findeth he. Thought made thou suffer, for mind seeks. Thou lives for the world, for thou is the world. Thou lives for love, for thou is love.

Saint : I too, shall pass. All I see, shall pass. Grief filled my heart.

Rose : Flowers thou sees, soon withers, submerges as a soil, borns anew a new flower, from the empty space giveth by withered one. Waters thou sees, rises above as moist clouds, comes again from the skies, from the empty space giveth, thus nothingness a law.

Saint : Loved ones I've known may pass soon. Great sorrow is filled in my visions.

Rose : As one blinketh an eye, sees all vanishing, thus compassion arises. Though thou felt in hearts, so let heart show thou way. For thou sorrows in thou dreams. For thou grief in thou attachments. For we a disciple of fate, thus things not our hands, we let be.

Saint : Why they merge as nothingness? Aren't thou sad knowing this, rose?

Rose : Ones who dies, an appearance. For they nought truly die. For they made us who we are. What our wants, among wish of nature. Fate taketh all, giveth all. Doing nought of my hands. Service we do to nature, for everything is of nature.

Saint : For all the people who gave me suffering, will pass away. I feel immense grief for them.

Rose : Crushed an art, burned an insect, flew away a bird, for all nature dies silently, as a leaf withers. Thou shall pass, why quarrel, as thou knows this? Thou sorrows disappear as thou dies. Thou thoughts vanish away. See all love, see all thou. Thus quiet the mind.`
  },
  {
    slug: 'lily',
    title: 'Lily',
    section: 'Stories',
    sectionSlug: 'stories',
    content: `In the streets of London, on a cold evening, near the shore, away from the noises of city.
A girl named Lily and her mother named Sofia were walking down the road.
As they were looking at the stars, they pondered at questions of existence.

Lily : What is life, mother?

Sofia : That which you are living.

Lily : And what am I living? (Gentle Smile)

Sofia : O, my darling. Aren't you made of cells and bones. O, you are living that.

Lily : So life is cells and bones living for other cells and bones.

Sofia : Life is simple, my child. Humans and their languages have made it complex.

Lily : O, I see. But why are cells and bones living anyway?

Sofia : What could have been otherwise, my child? Cells and bones are afraid to die, so they are living for themselves. To reduce their own sufferings. And to dance with life.

Lily : They can die otherwise. Everyone can disappear. Why they choose to live?

Sofia : Cells and bones are bound to live for a cause, my child. Though cells rejoice as they thinketh they are the cause. They thinketh proudly on freedom they see. They thinketh they suffer for a good cause. As they believeth on mysterious causes, they fear their time ending by.

Lily : I'm doing everything I could've done, mother. Why would I need more time anyway?

Sofia : You're a sleeping beauty, my child.

Lily : Oh, I'm a beauty. But I'm not sleeping.

Sofia : You're awake. But you're dreaming.

Lily : Yeah. I'm dreaming of an ice-cream.

Sofia gently holds her hand and took her to the ice-cream shop.`
  },
  {
    slug: 'drunk',
    title: 'Drunk',
    section: 'Stories',
    sectionSlug: 'stories',
    content: `Once upon a time, a drunk man walked alone, in the middle of a night.

He then found a sadhu, an old man resting beneath the tree.

Drunk man : I drink, and I am happy. Then I suffer, and I am sad. Why, old man?

Old man : Pleasures you seek, perception you believeth, unafraid of the effect. Thou suffers, thou cries, yet thou escapes again for a drink. Neither saying nor thou changes the cause. For ceasing suffering implies ceasing the cause. Cause as you drinketh. Cause as you feeleth pleasure. Effects nought goes till the cause ceases. Nought consolidate thyself, as thy asked me. Thousand tomorrows be same, as thou drinketh again. Nought magic exists, nought a one night miracle. Change implies today, then thou believeth a new day.

Drunk man : Dear old man, nought he may touch a drink again, as he begin a new end, from the causes he do today, may have long term effect again, for he may do good again.`
  },
  {
    slug: 'beggar',
    title: 'Beggar',
    section: 'Stories',
    sectionSlug: 'stories',
    content: `Once upon a morning, Professor was walking roadside towards the beautiful waterfall.

Along the way, the begger said rudely, 'Give me your money. I need to eat.'

Professor : Body of yours seems fine. Go do some work and earn.

Begger : I know it all. I know this the only way to live.

Professor : You're a Ignorant brat. Don't you see others working?

Begger : Put yourselves in mine shoes and see mine Ignorance become bliss.

Professor : People like you never understands. Illiterate ones.

Begger : Illiterate is you, having bookish knowing, and have never seen the world. Who are you to decide mine Ignorance?

Professor : Okay. And you've assumed others do not know what you know. Let us see who knows more. Tell me what you've known.

Begger : I know the ultimate nature of reality. I'm he itself. A pure awareness within. I am neither my body nor my mind. Everything in this world is perfect. So let it happen, theirs nothing for me to do. For mine appearance is an object, not the knower. This world is temporary. I'll die anyway. So why not today. Until then I'm living as I want.

Professor : (Shocked) After knowing all this, you choose to become a begger. You left the world for what it is, letting others suffer. And here begging from others karma. In your knowing lies pure unknowing. You're blinded by beliefs. And doctrines. No matter how true they seem. No one ever knows what true is. Neither you nor me.

Begger : For me, you're the Ignorant brat. Don't agree with me? You'll know yourself as death approaches you one day. Nothing you had when born, and nothing you take when dead. All there is. An Illusion. A dream. A fantasy indeed.

Professor knew he's perfectly Ignorant. And he'll only know when his family either dies of starvation or his kids began to beg on streets. Professor didn't said anything further and moved towards waterfall with a little sadness for him.`
  },
  {
    slug: 'queen',
    title: 'Queen',
    section: 'Stories',
    sectionSlug: 'stories',
    content: `Once upon a time, married a beautiful girl and a prince.
Upon the battle next forth, the prince died.
The girl on his grave whispered, 'I'll always love you, and miss you.'
He listened. From the skies. From the birds. But remain silent.
The girl became the Queen, and discovered a secret letter from the prince.
In that letter, it was written, 'Your wounds cannot bound you from your destiny'.
The girl felt many emotions at once. Still couldn't grasp the essence of what he said.
She went to the old man. The old man was walking near the river of the temple.

She asked the old man, 'What are you looking at, old man?'

The old man said, 'I'm watching my life passing by as the water flows.'

She softly spoke, 'I can feel that too. Old man, our prince died. Our kingdom has fallen.'

The old man said, 'Oh, he became the same sand from where he was born.'

She became sad, 'All I have is my love for the prince. However, I couldn't understand the last words he has left for me. That is, 'Your wounds cannot bound you from your destiny.'

The old man said, 'Your wounds were never yours. They are the essence of either your body, or your mind. And they cannot bound you. For what you do is never yours, but of the destiny. What is there to bound if nothing is yours anyway. What bounds you are not the wounds. But your beliefs that they may bound you. Consider them as the very essence that fulfills your destiny. For nothing ever happens, without a reason. For nothing ever happens, without a genuine cause. See for yourself as you see your life passing by, as I've seen mine.'

She said, 'What does it all mean if he's not with me?'

The old man said, 'Do you not love him? Then see him in your heart. In the roses and the birds. For the body will decay. For the appearance belongs to your eyes. Things that'll die are not that you love. For things that die are things your body needs. That things that keep you afraid are what your mind needs. Let go of your attachments. For everyone dies one day anyway, either today or someday. Let go of things beyond what you cannot hold. And you'll see your heart goes on. For love is divine. You'll see him everywhere. For love that forever flows.'

She said, 'I understood. My grief is my own sorrow. My belonging is my own need. My love is my own destiny. For love will guide me. And will show me the way.'`
  }
]

const poems: Chapter[] = [
  {
    slug: 'worlds-sorrow',
    title: "World's Sorrow",
    section: 'Poems',
    sectionSlug: 'poems',
    content: `beauty I'll see, each moment fresh as rose
colors of life, I'll sing along as the last resort
as I become the sand, I'll disappear in everything
as a fresh flower blooms, when the old one fades
I'll born once again soon as the child of rose

fly as I'll, as a bird flies alone
leaving behind everything, I still hold
as I leave, I'll leave flowers for loved ones
never will I look ahead, for days to come

O, father, I love you for all burdens you had for me
O, mother, I love you for all the beauty you gave me
for the ones I loved alone, remains in grief
everything soon disappears in dust
even theirs sorrows and grief

stars that shine, and the sun that glows
roses of love, and the songs of birds
when loved ones, rest in fate
then grief dissolves in love

I too, shall pass
all I see, shall pass
how can I not be sad
for I see ashes of fate

liveth I each day, as a lifetime
and as I see a new dawn, and the sky
I'd believe, this'd be the last, I'll ever see

world's sorrow I see, too early to go
for I wanted to drew stars on scars
for I wanted to feel theirs beauty

as I close my eyes, I can see
nothing will ever come with me
everything disappears, as I die
even my dreams and screams
thus nothing can ever save me

as I close my eyes, and as I sleep
I'll never be awake, the same as me
a new life emerges, a new beginning
as I'll open eyes, I'll become the rose
no sorrows will I remember of me

all I see, I see alone
as I die, so will my shadows
a side of me, none will ever know
all life has stood upon me, I can see
I can see the sorrows, and the smiles
I can see the good, I've ever done
sorrys, I missed. love letters, I never sent

I'm in roses. I'm in birds. I'm in sky. and I'm the sun
even as I disappear, look for me in smile of a child
even as I die, look for me in your hearts`
  },
  {
    slug: 'spirit-lead-me',
    title: 'Spirit Lead Me',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `for once thy be thunder
for as thunders sees no fear
for once thy be clouds
for as clouds sees no shame
for once thy be waves
for as waves sees no mind
for spirit lead me as I see divine
for I can rest as thou embrace

I'll dance on my own for even if music dies
I'll be a star shining alone ever bright
for I'd love to be a love one side
for spirit lead me as I see love
for alone I'll rise in my eyes

as you abound in oceans of my heart
I'll walk with you upon the waters
deeper than my faith could wander
for spirit lead me where I see trust
for I'll see beauty where I see no lust

for once, I want to be a rain sunshine
for once, I want thou umbrella valentine
umbrella's a need as the rain blows
umbrella's a bleed as the rain goes
for spirit lead me where I see sorrow
to be the saviors of their tomorrow

as the day bleeds into nightfalls
as the night shines into yellow dawns
here I am forever awaiting for you
there I will be forever creating for you
for spirit lead me where I see meaning
for in your presence my eyes see greening

mysteries of feet wanders on lands of belonging
oceans of mind stands on waters of longing
be free of my belonging and longing
for Spirit lead me where I see beauty
for your grace is my courage to do duty

with your eyes and with your name
I'll sing as birds and I'll dance as game
for spirit lead me where I see you
sovereign hands become you`
  },
  {
    slug: 'unsaid-words',
    title: 'Unsaid Words',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `loved ones
on my grave
there hearts
as they grief
words left
unsaid

secrets of heart
deep in chambers
hidden are they
I be the wind
pass thy secrets
then thy sleep

O, father
happy thou nought
burden thou felt lot
still thou gave all
as thou love recall
all thou did ever right
all I felt made ever bright
couldn't return thou one
all the luxuries I had

O, mother
suffered thou lot
as seen thou eyes
still thou chooses life
as thou seen meaning thy
smiles I wished to give thou all
couldn't undo what happened all
never would I let thou suffer
couldn't stand for you
when thou needed me

O, love
wanted to feel loveth as I loved
though written was something else
for fate does chooses best for us
someone better thy wish you'd find
for beautiful forever remains thou life
sorry as I couldn't hold thou forever
sorry for secrets thy couldn't tell
smiles we shared tears we wipped
may stay with thou forever
may I remain a chapter
not novel you'd grief

O, friend
my side thou were
when no one was
never thou let me alone
thou gave me thee time
thou made me felt worth
I couldn't help thou enough

O, cousin
memories cherished thou
guided hand forever thou
forever inspired of thou eyes
for beautiful is thou life
happy for thou
more than my life

O, teacher
seen hope of thou eyes
to become thee pride
wisdom thou gave me
though I failed miserably
for fate nought my hands

here my feel for you unsaid
here I bleed for I say unsaid`
  },
  {
    slug: 'let-me-die',
    title: 'Let Me Die',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `endless tomorrows seen
the time mere a Illusion
feel my disappearance
for nothing lasts forever

heart sees
all as me
heart knows
all as one

born to nature die to nature
nothing can I have as I go
nothing will ever save me

here to listen
smiles to bring
sorrows to cure
same I am as a rose

so let me die
let me rest in peace

clouds I am sky I am
weather I am of thou life
rains as they falls
thus I be a sand

once I die
best I be
once I empty
rest I be
once I thou
love I be

so let me die
for once
so let me die
for eternity
so let me die
for you`
  },
  {
    slug: 'fly-little-sparrow',
    title: 'Fly Little Sparrow',
    section: 'Poems',
    sectionSlug: 'poems',
    specialEffect: 'birds',
    content: `once a sparrow
became the kangaroo
for what she wanted
was to Jump on Lands
where the love takes
and her hope remains
she let loved ones guide
and the land be mine

once a sparrow
became the whale
for what she wanted
was to dive In waters
where the fate takes
and her faith remains
she let the water guide
and the water be mine

once a sparrow
became the love
for what she wanted
was to be beloved
where the courage takes
and her beauty remains
she let the mirror guide
and found herself
as little sparrow

O, little sparrow
as you wish to fly high
mysterious roads of you
as you believe your heart
so becomes your fear an art

O, little sparrow
your wounds
cannot bound you
from your destiny

O, little sparrow
In yours imperfections
lies pure perfection
In yours beauty
lies pure art

O, little sparrow
so adorable you are
so stay soft as you are
nothing there is
to be afraid of
who you are

O, little sparrow
In skies, you see
everyone you love
In blink of an eye
see theirs sorrow
see theirs dream
and be free
of your own

O, little sparrow
see other birds singing
and the winds breezing
be free, and fly high
for what you seek
is never mine

O, little sparrow
roses I've given you
with a crying soul
so little I hope
as I found my stars
butterfly you are

O, little sparrow
ones who cherish
the smiles of a bird
ones who rejoice
in care of a bird
are yours

O, little sparrow
one day, you'll fly
one day, you'll leave
let us sit till then
let us be

O, little sparrow
let us together
sit quietly
let us together
fly away

O, little sparrow
before you fly
see me as rose
in your lovely hearts

O, little sparrow
even if you sing alone
even if you fly alone
I'll be there for you
by yours side

as the sparrow flies alone
seeks nothing from anyone
as the sparrow leaves sorrow
becomes free from everyone

fly, little sparrow
forever beautiful you are
forever until the end of time
for I'll be there forever

fly, little sparrow
and sing songs
of dears Joy
with courage
of dears heart

fly, little sparrow
and smile always
for you're with rose
love that forever flows

fly, little sparrow
and hold my scars
dear to yours heart
for I can see your scars
and I like them as they are

fly, little sparrow
never can I hold
for what I need
nothing can I offer
other than love`
  },
  {
    slug: 'infinite-space-i-am',
    title: 'Infinite Space I Am',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `abandon longing to liberation
for theirs no liberation to seek
abandon longing to attachment
for theirs no thing of your own
abandon longing to rejection
for theirs nothing that you do
abandon longing to desire
for theirs no one to please

as I still the mind
so do I feel alright
but stilling needs again
for the mind screams again
then stilling isn't the essence

all dual nondual, as lord remains nondual
Infinite space I am, for that remains nondual
neither touch nor seen, neither given nor taken
neither born nor dead, in that all appears nondual

within or apart, as a mirror becomes
seen isn't seen, beyond eyes that comes
burden as this world, in a forest of thy body
as I become the fire, sees ashes of thy mind

things dissolve as air, when they burn again
waves essence as water, when they be still again
beyond destruction of world, who shines world
all appears as him, for he who never disappears`
  },
  {
    slug: 'emptiness-i-am',
    title: 'Emptiness I Am',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `a child self I am
a silent self I am
energy not distorts
that is who I am

why live in grieve?
for energy never dies
infinite space I am
in a box I feel I am

what a soul? what a being?
that never ceases I am
dissolve the box I am
as that emptiness I am
grow your tree of life
the seed of void I am
seed no longer a seed
a sprout of space I am

void thou color
colorless thou heart
fills thyself yet
fully imparts thou art
matter sees all one
yet never utters
what to say then
of pure color thou heart?

diary what looks
as he or a void
dance he sings
as he or the world
what to say of utter unfelt?
What to explain of sweet taste?
see thyself, what bad you'd face?`
  },
  {
    slug: 'all-i-need',
    title: 'All I Need',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `darkness of days
and lights of nights
colors as they melt
birds as they chant
silence is all I need
to see beneath

bounded I feel by destiny
wounds guide by harmony
for courage is all I need
to shine as star indeed

love thy even though alone
mind thy even though stone
yet thou tears thy apart
thy heart into pieces
thy skin and bones
home is all I need
for melodies exceed

if only I could hear
silent voices underneath
hidden sorrows beneath
i could fill their lives
hands would be proud
of me born for a reason
for a reason is all I need
to ignite heart's fire within`
  },
  {
    slug: 'ignorance-of-mine',
    title: 'Ignorance of Mine',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `smile thy sees
care thy breeze
for they care not
then thy do freeze
Ignorance of thy
made thy cheese

as thy says
nought listened thy
as thou speaks
nought careth thy
words melts of air
reaching soft ear
Ignorance of thy
made thy despair

wonders thy of Ignorance bliss
for bliss when nothing thy feareth
for fearth thy nought of what thy is
Ignorance of thy made thy compare

the sun and the stars ignores my hate
the day and the night ignores when I break
the rose and the water ignores we use thou
birds as they fly away ignores we care thou
for what they ignore was never truly theirs
for what they embrace was always theirs
for they never live of their own ignorance
ignorance of mine made me fearth

ignorant thy is of own beliefs
Thy cares not of own reliefs
seen thy arrogance of thee
for everything passes once
thus ignorance of thee`
  },
  {
    slug: 'i-am-that-dream',
    title: 'I Am That Dream',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `oceans they abide
waves that calm
clouds flowing thou
In a yellow blue sky
shades of colors
burden of clouds
worries of thou
of red blue life
thus all seems
life a dream

dream is mine
for dream alone
cannot escape itself
dream is yours
for sorrow I see
cannot fade so soon
dream of they
for there desire
cannot vanish as air
dream of world
for world nought mine
cannot appearance be true

love abides in shades of moon
hate hides in mirage of doom
all entities becomes love of roses
as duality subsides lovers thou bloom

colorless existence towards eternity
as I seek blissful life towards dignity
eternal formless is one who remains
as thou become one who sustains
for who am I to see the unseen
knowing was never mine
I am that will ever shine
for all that remains
I who sustains

faces unreal as they appear
demands do they thou fear
fearless soul seeks divine
for truth alone prevails
all else fades away
in he who remains`
  },
  {
    slug: 'dreams-worries',
    title: "Dream's Worries",
    section: 'Poems',
    sectionSlug: 'poems',
    content: `as I see the shinning stars
so do I dream of milky mars
trapped I feel by mine scars
I wish to fly with mine cars

can birds dream of roses
and lions dream of stars
never do they dream
always so serene

I think I dream I live I dream
even sleep feels like a dream
dreams are as thou never mine
mine wishes and wants a dream
mystery of dreams as we unreal
rides me beautiful as we feel

all that feels like a dream
for the dreamer made the dream
but the dream was never of his
for the dreamer becomes the dream

why worry of a dream
for this dream is a theme
when life remains a cream
I'll touch the comet's beam

why worry of a dream
for a dream has no cause
even if pain remains the boss
we'll fight to raise esteem ofcourse

why worry of a dream
when there's one supreme
nothing seems to scream
when thou dissolves as cream

why worry of a dream
for dreams a brave game
nothing remains to claim
and nothing to feel afraid

thus play the game and exclaim
that you can burn like a flame
to rise from the ashes of that fire
that you ignited from yours name`
  },
  {
    slug: 'magic-of-thy',
    title: 'Magic of Thy',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `sun as it glows
water as it flows
ants as they walk
people as they talk
magic in these forms

blind as it sees
deaf as it hears
all disappears
as who he is
magic I seer

I see with eyes
I listen with ear
I bear burdens
Magic as I care

body of mine, mind of mine
Whos mine that says mine?
neither doer nor takes
who's me that bears?
magic as I despair

what I wear? what I care?
who's who that bears?
vanish the dreams
for I'll never know
magic as I flow`
  },
  {
    slug: 'a-leaf-poem',
    title: 'A Leaf',
    section: 'Poems',
    sectionSlug: 'poems',
    specialEffect: 'leaves',
    content: `a leaf's heart that beats here
beyond mind's clinging time
as it utters purest truth
a symbol of love he is

as leaf sees the world
for all seeking there is
leaf himself all he needs
as a wind when breezes
ever bliss he feels

harmonious sound of sun's rays
as they touch, a leaf feels

leaf enriches a tree, asks for no wishes
yet withers quietly, with a gentle feel

such elegance of leaf's presence
as leaf withers to his beliefs
as he falls, hearing the call
never fears his withering
so lives as he feels`
  },
  {
    slug: 'possessed-poem',
    title: 'Possessed',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `mirror possessed me
and I remain free
sunset talked to me
and I remain silent
two voids merge me
and I remain unite

an empty chair unseen
unpossessed presence seen
not a person I am, a feeling
surrenders longing of seen

fear mine became discipline
what conflict did I gain?
fear thou became the gain
thus created more pain

life never missed me
thus I move unconditioned
no limit mind a intelligence
when silent awareness I became

when an artist becomes his art
himself free from dependence
and fully aware of his heart
can anything be beyond his art?`
  },
  {
    slug: 'be-a-legend',
    title: 'Be a Legend',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `take the keys
sprinkle the snow
let this show be slow
throw my worries now
for I love to bow my foe

be speechless and sleepless
and let actions be the glow
Inspire, admire, not dire
so be a legend and flow

what matters what not
not for the mind to think
let all rest in supreme doer
oh hello Ignorance says me
never were anyone yours

Inspire so they hold on you
no longer you hold on them
oh hello learning says me
so be grand legend as gem

brighten, be a champion
in cleverland of yours
be a legend as diamond
in greenland of yours

hardened by fate
glistened by game
frightened by unloved
be a brightened legend
die awakened as beloved

even as darkened life
see life thus be clear
be a legend as disillusioned
that even discipline fears

unimagined as such
unexamined life of mine
reawaken as a pure legend
strengthen as one who cares`
  },
  {
    slug: 'duty-alone',
    title: 'Duty Alone',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `free is who, who listens heart
and abandons all conceptions
bliss is who, who lives for family
and rejoices for all actions

one who earns, one who lives
not self, but family before he
he bliss, who puts his heart
duty alone before he

no wisdom greater than a heart
love thus we need to melt ego's part
survival for loved ones matters at all
for life's a forest who sees his call

philosophies, melts away after all
as a dust, as a leaf that softly falls
please forgive me for I'm small
I know nothing sir as I recall`
  },
  {
    slug: 'nothing-except-life',
    title: 'Nothing Except Life',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `duty alone for the world
for nothing was ever ours
follows universal dhamma
give to world we wish to take
truth and non injury of ours

all knowledge and dreams
thus functions of environment
life is then to give to the world
that dream which was never ours

nothing could we claim as ours
for what we take when we die
life itself is enough to live
for the love of the world

all achievements
are mental fabrications
only pain moves the world
of what we try is to escape that
nothing else we've ever obtained`
  },
  {
    slug: 'why-am-i-here',
    title: 'Why Am I Here',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `here or there all the same
universe is all we care
see as bird's eye far beyond
for the world as we despair
here we sleep, there we eat
thus all mere compare

here I am, for a reason
Could I ever be there?
neither here, nor there
no choice to go where
where I am, I wish to be
fate after all we care

whats there for here?
we wish to be there
wherever you are
unique to yourself
after all, who cares

who's the I says here?
mirage or a mirror bare
see the ego cry for thyself
in a utter senseless fair

where the thought came from?
then who puts it there?
here I am, thinking there
as a endless game of player`
  },
  {
    slug: 'what-thou-may-do',
    title: 'What Thou May Do',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `what thy may do
as thy hears each cry
as men prey men
as hate making hate
as riots there
as their self appear

what thy may do
as thy hears each scream
as people struggle by
as one leaves faith
as warriors quitting by
as one fears death

what thy may do
as thy hears each tick
as the age growing by
as thy blinks each moment
as the time passing by
as thy takes each breadth`
  },
  {
    slug: 'why-then',
    title: 'Why Then',
    section: 'Poems',
    sectionSlug: 'poems',
    content: `when empty stomach aches
when poverty cries at thou feets
why then thou philosophizes?
why then thou knows?

when a child learns naturally
when a father learns hardships
why then thou need books?
why then thou memorizes?

when pain moves the world
when love abides in us as always
why then thou seeks liberation?
why thou becomes a saint?

when awareness we are
as we rest in appearance
why thou says 'I' exist?
why we say I am that?

when truth beyond words
as life seems a dream
why then thou explains?
why thou believes at all?

when I am not the doer
as I am not the mind
why thou relies on fate?
why thou worries at all?`
  }
]

const sparrowChapters: Chapter[] = [
  {
    slug: 'besides',
    title: 'Besides',
    section: 'Sparrow',
    sectionSlug: 'sparrow',
    content: `Sparrow : Can we be, and sit besides? Can we share, and feel besides?

Rose : So let us see life as it passes by, together quietly. Of course, we can.

Sparrow : Such a beauty of a rose, can I nought be he?

Rose : Feeleth thy same way, of can I nought be she?

Sparrow : So let us dance with life, see where it goes.

Rose : He remain as he is, yet longs to be she, as he nought seen her scars, as he nought seen her pain, though seen he all of himself, beauty and beast he, though he sees beauty of she, thus his beast dissolves in she, though he nought knows, why he a beast?`
  },
  {
    slug: 'maintenance',
    title: 'Maintenance',
    section: 'Sparrow',
    sectionSlug: 'sparrow',
    content: `Sparrow : Do I need maintenance to be yours friend?

Rose : I am all yours anyway. With me, there is no need to pretend who you want to be. With others, they may need you for what they want. And there's barely anything I need.

Sparrow : If you do not need me, do you not feel alone?

Rose : I was born alone, in the land of heavens. Then I saw you, and you became my reason to live. Never can I hold you. Never can I possess you. For everything is of nature, and nothing can ever be mine. But if you go away, the reason to see a new dawn may go away. Because the only reason I live, is to spread love.

Sparrow : Is there a similarity in me and you?

Rose : The only reason you are here with me is because I'm you. Somewhere in your heart, you know. Though as you perceive me, and as you listen to me. Once it reaches you, then everything will be filtered as you.

Sparrow : Finding someone to be yours similar is very terrifying rose.

Rose : Only you can know what terrifies you, and what is there to escape it. Other may replace you, though you may feel sad, so let them absorb you, and become you. Be free, only then can you see the beauty behind your scars.

Sparrow : But I'm Inspired from ones who are not me. (Sad face)

Rose : You are fascinated by the mysteries that binds you, and things they've done you couldn't. You're inspired not from the other, but from whats within your heart. Things you wish you could've done, thus that reminds you of yours scars. That inspiration reminds you, that there is still more ahead of you.

Sparrow : What if there no longer remains any mystery?

Rose : Then you will see all their beautiful scars, and you will see all of them as you. Then alone, either you'll be bored or you'll be in love. Then let it be fate.

Sparrow : That's not fate. I'll decide whom to love and whom to be bored from.

Rose : Love gives us no choice sparrow. You shall know one day.`
  },
  {
    slug: 'vibes',
    title: 'Vibes',
    section: 'Sparrow',
    sectionSlug: 'sparrow',
    content: `Rose : Have you ever felt vibes? Whats that to you?

Little Sparrow : Can be someone's inner peace or some divine energy. I don't know.

Rose : I feel it's a sense of belonging and understanding. Trust that vibe sparrow. (Smiled)

Little Sparrow : I'm not sure, should I trust that vibe or not. I feel afraid rose. (Sad face)

Rose : Do we need trust to listen to the music we like? Do we need trust to be with the nature where we feel alive? Vibe is nothing but our self identification with the world. We feel our story being said. They understand us. And accept us. They made us feel belong.

Little sparrow : I don't trust the self that much. Vibes aren't for me.

Rose : As we move with world. A lot resonates with us. We somehow know whats to be done. The feelings do guide us. When we surrender, then there be freedom of self with the world. And there remains no conflict. Feeling you've of not trusting your feelings. So the vibes are opposing other vibes. Conflict may be felt. But there isn't. For one feeling is always superior than others. Only in silence can they be truly felt and understood.

Little sparrow : I don't feel like talking to anyone sometimes.

Rose : Vibes are not supposed to make you sad. Can there be any logical reasoning to why you're feeling that. Surrender but do not feel sad. For sadness isn't your inert nature. For you'll always try to escape it. That which you'll never escape. Happiness is. Human's nature. Understand why you're sad. Deeper feelings hasn't been felt yet. There's more ahead of you.

Little sparrow : True that. Neither I want to feel sad nor those bad vibes.

Rose : Bad vibes. There's a good and bad to vibe. Didn't knew that?

Little sparrow : Yeah. Even spiritual vibes.

Rose : (Laughed) Okay.`
  },
  {
    slug: 'insults',
    title: 'Insults',
    section: 'Sparrow',
    sectionSlug: 'sparrow',
    content: `Sparrow : What do I do if someone insults?

Rose : You felt insulted, not if they do or not. It mattered to you. You believed in what they said to be true. In that believing, your ego fought for itself. And argument began.

Sparrow : But I felt sad. How else do I tackle it?

Rose : Do what they say matters? Of what significance it is. And look at the innocence of them. For they don't know what they are saying. Forgive them. For they are Immature.

Sparrow : I feel Immature too, rose.

Rose : See with my eyes. For your Immaturity is the most beautiful thing I've ever seen. Let your feelings guide you. With whom you feel Immature? Either they don't know what they say, or you don't. Look at yourself. And remain in truth with your speech. For if they don't understand. Let them be. For in your truth is your answer for your feelings.

Sparrow : Umbrella's a burden when rain stops. Why?

Rose : That isn't a burden. For you holded it when you needed. And then it became you. And you couldn't even feel its presence. As soon as rain comes back, you could feel its weight. For its significance is only in the weight it brings you. It's the protector of your heart. For it doesn't need anything from you. It's there.

Sparrow : I do understand.`
  },
  {
    slug: 'za-balance',
    title: 'Za Balance',
    section: 'Sparrow',
    sectionSlug: 'sparrow',
    content: `Sparrow spread her arms wide open.
She felt alive as the breezing wind touched her.

Sparrow : za balance. (loudly)

Rose : za wind actually. (says loudly)

Sparrow : Do you believe I'm za balance?

Rose : I've seen love in you for others. I've seen sorrow in you for others. I've seen you. Have you seen yourself? Whatever I believe. That is mine. Not yours. Do you believe you're za balance?

Sparrow : I'm not sure. I'm afraid, as I'm not Inspiring others. Others don't take me seriously.

Rose : Look how far have you come. You've looked at your own scars. And are ready to peel them one by one. I'm with you. Together, we will hold our scars, and drew stars on them.

Sparrow : Thank you. Together, forever.`
  },
  {
    slug: 'want',
    title: 'Want',
    section: 'Sparrow',
    sectionSlug: 'sparrow',
    content: `Sparrow : What do you want in your life, rose? (Excited)

Rose : I want nothing; for there's no 'I' to want. All I need is what's necessary for this body and mind to live. For the pain I suffer, I may need peace. For the love of others, I may need to give. For the love of wisdom, I may need to know. But there's a may; for I cling to nothing. All I want as life shows me what it wants from a rose. (Smiled)

Sparrow : The pain. The love. The wisdom. What are they to you, rose? (Curious)

Rose : For the pain; only pain moves the world. For the love; everyone is me and there is no me. For the wisdom; intelligence flows in silence. (Whispered)

Sparrow : I barely understood what you said. (Confused)

Rose : Let things be its own accord. You may know yourself.`
  },
  {
    slug: 'need',
    title: 'Need',
    section: 'Sparrow',
    sectionSlug: 'sparrow',
    content: `Rose : Why do you sit near me sparrow?

Sparrow : Nothing, I need from you. The only reason is that I feel happy and I feel relaxed.

Rose : I only need her happiness. And when she needs nothing from anyone, she'll be free. (Whispers himself)

Rose : I knew you feel relaxed around me, because I'm honest with you. One thing I may say, you are beautiful forever until the end of life, and I am too. So why should we worry so much? Let us dance again.

Sparrow : And . . . (Whispers slowly)

Rose : And I need thou sparrow to change me as a sparrow.

Sparrow left, keeping a moment of silence.
Rose since then, is waiting for her, to whisper again.`
  }
]

const diaryContent: Chapter[] = [
  {
    slug: 'diary-of-rose',
    title: 'Diary of Rose',
    section: 'Diary',
    sectionSlug: 'diary',
    content: `Sir, I live for the love of the world.
Why then I've been given such sight,
when I'm so pity to Ignore all this,
and live for my small existence?

For the love of all beings, that I know I can't keep myself, that my dharma to let others know, of what they don't know, not knowing that they not know, for they don't know they need to know, for all the books I read, and all the things I see, they may bury down there. When I tell I learn more, when I change lives I rejoice more, to set men free is my life's commit, nothing else would I need more, not for myself but for the love, because they are nothing but me. To pen down my heart would be to bleed, for I may write till death, even if they care not, neither am I afraid of one who says me stupid, nor one who ignores me, for I can see compassion in their unknowing, for I was them once, even if they kill me, I'd love to be killed, but I may pen down my heart, for I am the light that dispells their darkness, for I am the medicine they may need when they feel ill, can you not see the people who suffer, turmoils they created themselves, how can I remain silent, for when you see pain of sorrows, people who grieve to ones who die, unfree from bondages, for they don't see their longings, nothing of them belongs here, to pen down my heart would be pure liberation, to vanish their desires as air who flows, for their minds are attached to things non-being, they panic when they see everyone pass, for they pass as I pass too, why to remain quiet, when I am the non doer, let me follow my dharma, to give to the world I've been given, for nothing belongs to me, neither I want them to bear the pain nor I can see all suffer, for I am the cure of their sorrows, so let me pen down my heart. One who realizes cannot remain ignorant, for many who gave their life, changed other's lives, for many failed and been burned, for they can never see their fate, I am among them, among the sages, but I've no pride of that for theirs no me, for the 'I' is not me but all the world, for the pain I'd endure; for the bliss I'd feel; all as I change other's lives, as I pen down my heart.

Once upon a time, I see myself as you, at the beginning of the end, where the end seems like the beginning. I say, please release a need to have known, and please drop your seeking, for their is no path for me to give you, but only compassion, and please then loose your sense of self, for that ego alone is your bondage to 'I', and please not believe but feel the universal self, and please not sit idle and function with love, and live for the love of other people.

Dharma is to live with love. Dharma is not do to others that which you do not want for yourself. Dharma is 'za balance' and the harmony. Never can we do to others what we don't want ourselves. Never we wanted to be hurt. Neither we wanted anyone to lie to us. It becomes the very nature for us to act with non-injury and speak with truth. Dharma can be situational. For if someone is hurting others then action has to be taken if there remains no choice otherwise. Sitting idle and watching the drama as it passes by is not what we would want if we were at their place to whom that drama is being imposed at. Dharma is universal and obvious. For even a thief hides his own loot after robbery because he doesn't want someone else to take what he claims as his.

Many things not perceived yet exists, rather believing on whats perceived, look within and reflect, as an entity by means I can learn more, rather depending on seen, recognize thus all same. The body can move, feel, act because of me. The mind can think, react, imagine because of me, so does the world exists because of me. I have created my world even if that appears to be unchanged by me, but the world was never in your hands, thus you become the world. All that appears to have any significance is all because of me, like a dream state, as soon as the observer wakes up, everything disappears. What appears is not the essence, for the essence is all the same, if you look closely, everything is water, made of hydrogens, more closely, even air has water, we are water, even fire has hydrogens, and thus all same, similarly all made of energy. We think as if the world is created so it must destruct some day, but real is who that never ceases to exist, thus I am real in the sense of having no appearance, for if I am within the world, so I am the world.

Unmanifest neither dies nor borns. That which is untouched by anything. Neither can fire burn it nor can water wet it. Unmanifest is that which has no appearance. Whereas manifest form is that whose appearance can be perceived as an object. As the river merges with the ocean leaving the ocean unchanged. Such that is the Self formless and unchanged. All appearances are unreal as real never ceases to exist. Why to grieve then? As all beings arise from the Unmanifest. Self can never be lost. Surrender yourself to the dispassion. Cease the craving of the pleasure. Though pain is inevitable. For that alone is the way change in world remains. Duty alone. For doing universally righteous thing without grasping results for the self motive. Attachment to the objects leads desire. From desire borns anger.

What are we seeking sir? Immortality of the Self. That which is a product of the environment itself. That self expression being the very reaction to our environment. All fears and beliefs are born from the very surrounding. Sir, conflict only arises from the false and the false. Never can it be for the true and the false. For whats true is very obvious.

Only pain moves the world sir. For the cause of pleasure is pain itself. Pleasures born from the false self yet leads to unnecessary pain. Only pain not born from pleasure but surroundings alone is that which moves the world. That pain has no conflict and its dissolution mere a intelligible functioning of mind. Sir, can there be a perfect surrounding free of pain. Surrounding can never be perfect sir, for perfection is a individual desire. As we also a result of surrounding that depends on subject's past and present. Then sir, doing wrong feels wrong and hence affects today. Know thyself as we say sir, when the self itself a mirage, a mere appearance, the 'being seen' and the perceived entity. That false subject a summation of its objects. World ever changes sir. Nothing ever remains same. Like a dream it is. Uncertainty then remains a law. For it is all there is.

Can the space be seen sir? Can it ever cease? for that appears truth; Even mine longing rejects mine truth. Stilling the mind isn't the essence; for we do that again and again; there is something to know; for then no stilling remains; here is no bondage or liberation; for even liberation is a seeking; all seeking a desire; that desire who caused; as we say everything's a reason; do that desire has reason; Sir I don't cling to anything; let me do as what life gives to be done; then nothing remains undone.

Ignorance either makes one blind or arrogant; blind when he doesn't know what he knows; arrogant when he thinks he knows all; peace is in the middle sir; can their be humble ignorance; for when he knows he doesn't know.

Dear sir, with profound respect, I've to know for myself, why to philosophize, when one cannot explain words beyond words, when saints like buddha cannot reason what they say, when stomach ache doesn't give you a time, when our eyes cry seeing our father cry, when we feel love seeing our mother love, when a simple life doesn't need to know. Though this feeling of mine, this ache to know and know, keep knowing forever, as if I've to get there, I don't know where when there's nothing I want. Is there an unconscious desire sir, that compels me to know? Is there a great compassion to teach others not to suffer? Is that the pursuit of knowing itself that rejoices me?

Sir, am I not a function of environment? All I am, from my family, from my society. Then why do we say I am the doer? For I feel everything I've done is not me. That everything I've thought is not me. If this existence is predetermined. Why then to blame someone for their sins? For their sins were not their fault. If they would have understood the totality. How they suffered through the ages with unknowing? Why then we punish sir? If we ourselves were starving to death, then anything we do to survive can't be wrong. Isn't that Ignorance not to have known not to harm others? Isn't that Ignorance not to have known himself as the world? How can I put a light on their Ignorance sir? What is in my hands to do? Is there nothing I can do sir? Why do I see the unseen? Is there no value of my love? Why do I feel the unfelt sir?

Who am I to say I am not the doer? Who am I to claim that knowing? I can't believe anything as such. Otherwise my existence would be a joke. All this time, I've suffered for my dreams, my passions, for my brothers and sisters. And yet you say, it was not me who did those. Then who was that, who controls my senses, who disciplines himself. Then who was that, who suffers the pain, and rejoices at pleasure. Then who was that, who cried when his father scolded, and smiled when his mother hugged. Who are those people that has felt the unexplainable? If I am not the doer. Then who did what I did? And why I did that anyway? Please sir, tell me.

Have you seen an ant sir? Wanders from here to there. Gathers food. Moves in herds. Has enormous potential. Yet blind in his vision. Believes on his smell. And keeps going. Until it dies. Neither he thought of himself nor could he see the significance of his existence. Such are humans that I see sir. They believe and go on. When they suffer, they go on finding answer. And when they rejoice, they say nothing matters. They don't even know themselves what they say, yet claim to have known the ultimate reality. What are they? Such a big egoism among men. I see them as a body, a mind, even that isn't theirs. And they claim to have gathered something, as if they can't live without those possessions. They made his own mirage. Yet scolds others for showing them mirage. And what this world has become? Men prey over other men. No humbleness. And such selfishness. They bring no mercy to weak. Yet they say that to be fate of the poor to die. With such a heart of stone, these men strive for comfort and power. What will they do that riches? Such blindness when they can't see their own death approaching by. Such anger and greed for others who hurt their egos. And yet my people, the world I see as one. Many of them crying on streets, for their kids to have food. Many could not get education. And yet these people of wealth, have divided our breed into kings and slaves. When the King doesn't see, he is not without his people. What can I do, mother? When I've seen the world suffer. I feel restless and crying. Who am I without my people?

What can I do for the love of this world sir, please begin from that? Before I pass, let this body be a service to humanity, with all that I have, free from bondages; world before myself. Keep saying philosophies when there are thousands dying of starvation, see your stomach ache as you become them. I am blissful to see I did not remain silent, else sitting by a corner and dying would been easier. Have you seen he sir? For in this poverty only, can your faith may tremble, and you may say, does he exist? And I see you speak of a dream thus claim to have nothing existed, when you see your people dying, when you see a baby crying, when you see the love of your mother, when you see the sorrows of your father; then my friend, you'll believe to exist, that is bound to happen.

Self discipline comes from fear sir, a need to escape our conflict and gain something. The fear expressed itself as a gain sir. Awareness has no discipline sir. Can we not act spontaneously sir? Can we not rejoice as we work? Why work seems hard sir? Why do we escape our work? Self conflict arises because we are afraid that we missed something sir. Life will not miss you sir.

Suffering then sir, is caused by dependence. A true artist is not dependent on his art sir, but he himself becomes the art. Influence thus creates dependency, and suppresses our intelligence sir. Dependence, caused by duality sir, implies escape from pain. Why escape sir? Can we not have a solution ourselves? Dependence sir, distorts love as well. Dependence gives us no choice. Be aware sir, and not leave any unconscious reaction. Be aware of sorrows sir, be an shock to awaken the mind. Intelligence thus, beyond musts and not, to see life as it is, a mirror of truth sir.

What is the philosophy of rose sir? Please let this word philosophy disappear, and only rose appear sir. Can we see our imagination as we hear rose sir? What appears in our eyes? Inexpressible feelings of utter love and sorrow sir. Please see sir. What does a rose feel? Can we for a moment be a rose? And see the world with the eyes of rose. Rose doesn't know language, can't talk, can't do anything, yet so peaceful and loving nature, and such a beautiful fragrance and beauty. Can we be like rose sir? Can we? Don't say how sir? See closely. Are we all not roses as a child?

Sir, can we be as a child? That drops all knowing. All that society has feeded us. The child being dependent had to know the false sir, we are not. We became a victim of that child sir, can we be a witness? What is there to think sir, except desire? Why do we desire sir? Is it due to pain we suffer? It seems we've no choice. Why then to worry and think sir?

Can we be a buddha sir? Such grace as one sees his face, and such humbleness and utter bliss. Can we have that bliss sir? Seeing the vast emptiness within. Seeing those people as me, yet there is no me. Can we act as no self sir? Unafraid of our scars and wants. Unafraid of they thinking on us. Can a act as an emptiness become utter love? Sir, all we need is to be as love.

Be an empty chair sir. A silent entity. A formless space. I cannot possess anything sir, but then I can be possessed. As the sunset possessed me, and roses possessed me. I dissolved in them sir. I became a presence, rather than a person. Truth then cannot be possessed sir. Holding that takes you far away. Truth thus comes when we disappear sir. The only way is to be possessed by that. Surrender yourself sir. When one appears as emptiness, how can there be any fear or possession sir?

As I walked besides who he is, as I saw the world around, an utter bubble I was living in, I felt as if I absolutely knew nothing sir. I am sorry for all this mess I made to myself. I saw the people working hard for their families, neither suffering nor rejoicing, seems to be already in bliss, as they do their duty, and as they lived, their beliefs did helped them survive sir. In this world sir, survival is the only rule to live, life seems to be a jungle sir, and the only way to live seems to be win. Sir, your conceptions did not helped at all, you felt confused and utter nervous, afraid and failed to express yourself as a buddha. You say ways to be like buddha, and yet cannot even act a moment like him. What about your philosophies and knowing sir, all melted away in dust. And In this cruel world, what are you with yours philosophies? Get up from fantasy land of yours sir, and awaken to silence. Trying to mimic like the buddha doesn't help sir. Look at your life, as you act. Please sir, wander more, you really know nothing at all, those books teach nothing sir. Your philosophies take you away from your truth, an utter bondage. You say of bliss sir, and seem to see that in a more blissful state. Your heart didn't helped you sir. Now I know precisely, I say with utter surety, that if a saint lives for his family, acting according to his dharma, he would have suffered less, rather than quitting the world, believeth to be a dream. Truly sir, you know nothing at all, and there is more ahead of you.

THE OLD DIARY OF ROSE

True as unknown
as mind seeks
the known
never finds
what true is

pleasures of pride
the shadow outcasts
pulling in reverse
towards a staircase
that never ends
his taking
becomes fear
his giving
becomes love

brave
is the sun
no shadow
in being light

a light
who needs
someone
to receive

a light
who becomes
infinitely null
if having
no one
to receive

a light
who wants
to subside itself
in nothingness
to dissolve itself
in everything

a light
giving
courage
to the one
who receives
hope
to the one
who believes

no one
looks at sun
with naked eyes
afraid of
the purity
of the sun

put a mirror
with the sun
a reflection
so pure
no mind
can distort it

all suffering
arises
from thought

beyond thought
is knowing
of cause
and effect

act
as soon as
you know

your deeds
your cause
and let go
of effects

have
no mind
in your things
no thing
in your mind

what is there
I want to know
in seeking
Into the unknown
o light
let me dissolve
shadows in me
so I could
trust myself
before the shadow

In this world
a flower
blossoms alone
it sings
with others
the song of love
it needs
water and sun
to reach the sky

I am
a mirror
of you

no control
in reflections
I receive

your pain
became
my love

so much
I have become
In becoming you

I am death
the cause of
someone's pain

I rest
in love
because
this is fate

flowers gives fragrance
but can not become Garden

flowers come and go
but Garden remains forever

secrets deep down in your heart
I feel like I know you from afar
does love remains if they are not?

secrets deep down in your heart
I know they feel heavier in your heart
are they special enough to hold in your heart?

secrets deep down in your heart
share your heart to someone's heart
are you afraid to accept them as they are?

secrets deep down in your heart
let them go for there's nothing to fear
will you feel light if you share your heart?

secrets deep down in your heart
let them not hold you towards the past
will you ever be free from the burden of your heart?

scars
I can no longer see my own scars once I see yours,
never mine were the scars but that of the world.

fate
see me rise from the ashes of fate, nothing are my ashes to that of world's sorrow, I am the cure as I carry your burdens, I am the change of my world, see me grow flowers from yours pain.

my hands, my change
I'm affected by things not in my hands, a game are my dreams as life play its game upon me, whatever future holds I may no longer bleed, let me be free of whats being expected, nothing that is yours is in my power, all I care of whats in my hands, that I can hold on forever, maybe then life becomes exactly the way I want, as I become the change, as I become the change.

grief
She was suffering from cancer and today is the last day of her life. The boy she loved came to her, cried and holded her hand, and asked, "Even though, you'll die. I see you smiling." The girl said, "I'll never die in your hearts. I'll never die in your dreams. I lived by my heart, exactly the way I want. I'm not afraid, what could had I done anyways. I'll rest in faith, and become one with God. Of what could be a dream of mine, as I'm sitting by my loved ones. Let me go, freely. Sooner or later, we all have to. Free me from the prison of need. I can see in your eyes, grief. I can see you can no longer live without me. See me in your eyes. See me in a child. See me become the same ash you are. And you'll soon see me in everything. See Impermanence, my love. A fresh rose blooms, as soon as the old one fades away, and dies silently. As I disappear, so will my liking and disliking."

dependence
Dependence distorts love. When I seek a need from someone who's deeds not in my hands. When I feel shallow and sad, I seek the need of others to make me feel delight. And when the other is no longer there. The need becomes attachment. No longer can I live without that need. Madness takes over you. And sadness. And hate. Every need has to come from within. And Independent of others. Even if we take others help. Mentally, being free.

satisfaction
Satisfaction is a feeling of blissfulness where you find yourself in state of absence of any desire (need) that is to say that you have everything that you ever truly wanted and everything is happening better than we expected it to be. When everything happens much better than we expected it to be because we expected everything to be the worst case scenario then we feel satisfied in this moment. In other words, we can say that satisfaction is the absence of desire and the absence of desire is itself the absence of fear of death which is only possible when you feel like you have everything.

sincerity
Without a destination, life will come to be aimless. Why is it? Do you not have time for yourself to think of what you want? Is it that you just don't know yet? You may think that you do not know what you want but you always know what you do not want. A want is always an effect of a non-want. You may not have the time to question yourself but life questions your every existence and it questions the sincerity of your desire. Sincerity does not mean wanting something. Sincerity means that you no longer have a choice and if you do not have what you want then you will die. The only reason that your life is not exactly the way you want is because you didn't really want it, and the only reason you didn't want it is because it is okay for you to be the way you are.

void
I started focus on the breadth, many times. I tried deep breadths to quiet the mind and focused on what I see. Yet I couldn't see beyond my vision. I closed my eyes. I shifted my focus towards the void. Penetrating deep inside my head. When the 'I' dissolves, I open my eyes. Completely silent. Focused on the nothingness inside the head. No name. No concept. No form. No consciousness. Nothingness ever expanding. All beliefs and experiences fading away into the void. The void remains, everything dissolves. And whatever I do, I simply do not know how I do. I feel light as air and formless as water, not holding to anything.

suffering
What causes suffering? One cannot possibly eliminate desires by believing a desire to be the cause of suffering because one's desire to reduce suffering comes to be a desire itself. If one cannot eliminate desires then one surely can eliminate attachment to desires. If one has no expectations then one would not have an attachment to desires and one would be free from suffering. One can only be satisfied when one has a desire for something but does not care that much about desiring it because he believes his life to be unconditional without his desires. Attachment is a belief that one cannot live without the thing they desperately desire. Expectations themselves are caused by an attachment. One's attachment is the cause of suffering. Everything we do is influenced by an attachment. When an attachment is absent then one is not frightened of anything because one would exist in absoluteness.

death
Why do we fear death? Death is a very natural thing. For nature thinks death not to be a bad thing. Life and death are two sides of the same coin. One cannot exist without the other. Living is a choice itself and living is an act of courage. Living in the knowledge of the end. Without the end, there is no beginning. The truth is life has an endpoint. And the endpoint isn't a good thing or a bad thing. The end is just knowing that you will die. Of what use is life if a man does not understand that he will die. The man believes that he knows that he is going to die. In reality, what he does shows the opposite of what he believes. His entire life is focused on trying to solve his problems. And he cares not for how beautiful this life can be. For once a man truly understands the truth that nothing in this life is permanent, his life becomes a play. Why do we fear knowing that we are going to die? If dying isn't good or bad then why do we fear death? Fear arises because of the 'Desire'. The desire to achieve something. The desire to have all wealthy pleasures. Having desires isn't good or bad either. Imagine that you are playing a game and you became so obsessed with winning that your focus shifted to knowing how to win and trying not to lose instead of playing the game itself. It is the same with life. You are so attached to your desires that you believe that you cannot live without them. You are saying, "I Refuse To Be Satisfied Until I Get What I Want." There is absolutely nothing wrong with getting what you want but refusing to be satisfied until you get what you want becomes a problem. Man does not fear death. For a person cannot fear something that he has never experienced. He fears not death but not having enough time to fulfil the desires that he can't live without. The fear of not having enough time to do the things he always wanted opens his eyes to the realisation that he wasted the time he already possesses in his life. This realisation makes him feel mad for not knowing what he knows now. And this feeling of knowing makes a person understand that he has never fully lived his life at all. It is not about guilt trapping yourself. For it was never in your control. It is about knowing that something is forever missing. Life is missing. Living is missing. Devotion is missing.

life
Life is an experience with no rules to follow. Life is nothing and everything and it depends on you, what you make out of it. Life is a choice, that is it. Understand that life is nothing more than a choice that gives us experience. Whatever we do, is a choice. We know that life is beyond our control. We can control a reaction, but not the consequences of that reaction. No matter how hard we try, no one can predict the future. Life gives everyone equal chance and therefore, it is random. It is us who decides to experience. Life is nothing without effort or challenge. It is designed to give us a purpose. It is a game.`
  }
]

export const sections: Section[] = [
  {
    slug: 'beginning',
    title: 'Beginning',
    chapters: [{
      slug: 'beginning',
      title: 'Beginning',
      section: 'Beginning',
      sectionSlug: 'beginning',
      content: beginningContent
    }]
  },
  {
    slug: 'insights',
    title: 'Insights',
    chapters: insightsChapters
  },
  {
    slug: 'stories',
    title: 'Stories',
    chapters: stories
  },
  {
    slug: 'poems',
    title: 'Poems',
    chapters: poems
  },
  {
    slug: 'sparrow',
    title: 'Sparrow',
    chapters: sparrowChapters
  },
  {
    slug: 'diary',
    title: 'Diary of Rose',
    chapters: diaryContent
  }
]

export function getAllChapters(): Chapter[] {
  return sections.flatMap(s => s.chapters)
}

export function getChapter(sectionSlug: string, slug: string): Chapter | undefined {
  const section = sections.find(s => s.slug === sectionSlug)
  return section?.chapters.find(c => c.slug === slug)
}

export function getSection(slug: string): Section | undefined {
  return sections.find(s => s.slug === slug)
}

export function getAdjacentChapters(currentSection: string, currentSlug: string): { prev: Chapter | null; next: Chapter | null } {
  const all = getAllChapters()
  const idx = all.findIndex(c => c.sectionSlug === currentSection && c.slug === currentSlug)
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null
  }
}

export function getRandomPassage(): Chapter {
  const all = getAllChapters()
  return all[Math.floor(Math.random() * all.length)]
}

export function getRandomLine(): { chapter: Chapter; line: string } {
  const passages = getAllChapters().flatMap(c => {
    const lines = c.content.split('\n').filter(l => l.trim().length > 20)
    return lines.map(line => ({ chapter: c, line }))
  })
  return passages[Math.floor(Math.random() * passages.length)]
}
