/*
  Writings: each piece shows as a preview in the Writings chapter and opens
  as a full sheet over the book at #writings/<slug>.
  `excerpt` is the preview text; `body` is the full piece (HTML).
*/
window.WRITINGS = [
  {
    slug: "what-i-learned-by-vibe-coding",
    title: "What I Learned by Vibe Coding",
    date: "Dec. 7, 2026",
    excerpt:
      "Recently, I had the opportunity to visit the final class session of HGSE’s Vibe Coding class, led by Karen Brennan. It was a wonderful celebration of creative energy and experimentation that makes the oft scary process of trying new things feel joyful.",
    body: `
<p>Recently, I had the opportunity to visit the final class session of HGSE’s Vibe Coding class, led by Karen Brennan. It was a wonderful celebration of creative energy and experimentation that makes the oft scary process of trying new things feel joyful. I was amazed at the ideas and visions that learners brought to life, and I was also surprised at how <em>different</em> vibe coding felt from even a year ago.</p>

<p>You see, I took this course myself in its first iteration in Fall 2025. We sat at big, round tables and vibe coded games, apps, art, and tools together for several hours each week. At the end of the course, we are asked to answer the question, “How should we approach creative collaboration with AI?” by reflecting on our own experiences building different projects in the course. After visiting this year’s class, I re-read my paper and was both pleasantly surprised and unnerved at how much I still resonate with some parts and feel distant from others. As I continue learning and writing about AI, I’m excited to explore and notice how I change as I build using AI.</p>

<hr>

<p><strong><em>How should we approach creative collaboration with AI?</em></strong> If you had asked me this question in September, I would have argued that AI collaboration was unidirectional. The human is creative, and the machine simply aims to fulfill the human’s vision. But I no longer think that it’s so cut and dry. To approach creative collaboration with AI, I now see that AI is magical, but not mystical.</p>

<p>What do I mean by this? AI is magic, but not in the “this will solve all the world’s problems” way. Just like the invention of written language, the printing press, and the Internet, AI is magical in how it expands our abilities and enables us to develop new skill areas. Creating using any tool is magic, and AI is no exception. However, it’s not mystical. It’s not a kind of intelligence that eliminates the need for human users, nor is it an intelligence that mirrors our own. We can work to understand it, and, given enough resources, it is our responsibility to characterize and assess its affordances and limitations.</p>

<p>So how did this change in position happen, and how did the activities of this course contribute?</p>

<h2>Breaking the Illusion</h2>

<p>One of the recurring themes from my selected reading passages was the allure of anthropomorphizing AI and the illusion of intelligence. Here are my chosen quotes from Week 1 and Week 5, with emphasis added:</p>

<blockquote>“The story of Clever Hans is compelling from many angles: <u>the relationship between desire, illusion, and action</u>, the business of spectacles, <u>how we anthropomorphize the nonhuman</u>, how biases emerge, and the politics of intelligence.” (Crawford, 2021, p. 3-4)</blockquote>

<blockquote>“Instead of trying to make use of the special capacities of computers, however, workers in artificial intelligence-blinded by their early success and <u>hypnotized by the assumption that thinking is a continuum</u>-<u>will settle for nothing short of unaided intelligence</u>.” (Dreyfus, 1972, p. 214)</blockquote>

<p>In these two quotes, I was struck by how easily we think of AI as having human attributes because that is the framing that is most natural and convenient to us. Instead of constructing a whole new mental model of what intelligence is (artificial or otherwise), we can just compare it to ourselves. We also over-simplify our own intelligence, as Dreyfus notes, into a continuum.</p>

<p>I found myself falling into this illusion multiple times at the beginning of the course. In Week 1, my illustrated story project using Claude ended up falling short of what I wanted. At one point, Claude created an illustration of my grandmother that looked more like an alien insect than a person. In prompts, I gave instructions like I was telling a person what to do (“Can you please make this part more accurate?”) instead of giving the context that a machine needed (“Currently the eyes are below the mouth. A person’s eyes should be above their mouth. Move the black points which should represent the eyes so they are positionally more towards the top of the circle.”) I assumed that AI understood context the same way that I did, and my end product was bizarre and strange.</p>

<p>Experiencing and building with the tool was the only way to break the illusion of anthropomorphization for me. As I saw more and more of Claude’s confused outputs, I realized that while I was still using natural language, it needed to be worded in a way that it would be able to translate into the desired output. Vague instructions like “make this realistic” did not produce the intended outcome from Claude, because Claude does not have the same context of reality as I did. Trial-and-erroring my way to a more successful prompt was actually the limit testing I needed to break the illusion. Claude is not a person, and treating it as such undermined the potential and output of the tool.</p>

<h2>Need for Expertise</h2>

<p>One of the biggest ways that I de-mystified and better characterized GenAI was by understanding what a difference user expertise makes. I used three sources to come to this understanding; watching TF examples, experiencing the impact of knowledge, and building intuition.</p>

<h3>1. Watching TF Examples</h3>

<p>I’ve learned that vibe coding a product is easy, but vibe coding a quality product is HARD. One of the other crazy conceptions I had before this class was that vibe coding would be easy. A few months ago, I told a software engineer friend that I was taking a vibe coding class. He joked, “You think you can do my job?” I laughed, “Maybe!” As I write this, I laugh at that memory. Vibe coding had seemed mystical, beyond my realm of understanding and mysterious. With vibe coding, I thought I would be able to do so many things. What I didn't understand was that even though the barrier to entry was lowered, the ceiling was still very high. And the only way to get closer to the ceiling is by having expertise.</p>

<p>I really appreciate how TF Ben reflected on this. He said:</p>

<blockquote>“When people speak of vibe coding as making code project creation "easy", I often wonder about the gap between my capability and that of a complete novice. Certainly, a novice could have built a correlation visualizer like mine without my programming knowledge. But how much more work and time would it have taken them--and would they be as able to explore the space of possibilities as I was,?” (Wheeler, 2025)</blockquote>

<p>Here, I am the novice. I definitely would not have been able to build a correlation visualizer anywhere near as easily as he did, and I wouldn’t have known to ask any of the questions that he asked. In fact, I don’t know if I could have gotten to the same level of quality without at least 5-6 times the time and effort that he probably used.</p>

<p>This also came to light in my Week 1 storytelling project. I was trying to incorporate audio into my project, but my lack of basic knowledge about how websites work prevented me from accurately prompting Claude for it. Moreover, because it was Week 1, I had no experience with Claude. So at that point I had no expertise on the LLM nor the tasks that I was asking it to do for me. Without me being able to give specific guardrails, Claude made a lot of choices on its own, and it took me a long time to try to correct the outcomes.</p>

<h3>2. Experiencing the Impact of Knowledge</h3>

<p>My current mental model is that the relationship between GenAI and CS knowledge is multiplicative. For example, in one of the weeks, Jacob did an example where he used an API key. I had no idea what this was. As we worked through the example, knowing what APIs are unlocked a whole world of possibilities. Could I link my tool to an email? Could I bring in other live data sources? This is what I consider an additive benefit. I learned about one concept (an API) and gained the benefit of knowing what and how it could potentially be used.</p>

<p class="formula"><em>What I can build = my knowledge + new knowledge</em></p>

<p>However, with AI, that relationship becomes so much more. After learning about APIs from Jacob’s video, I tried making the same project he did. My version did not work. I went back and forth with Claude to troubleshoot, asking question after question. It spit back tech jargon at me, and I demanded it use simpler language. Eventually I got it to a point where I understood that the issue was because my API key wasn’t active, and that it was a problem I couldn’t immediately solve. In this example, even though I didn’t know how to implement APIs, just knowing about their existence and the basic concept behind them allowed me to ask Claude better questions and build so much more than I would have with just my own knowledge.</p>

<p class="formula"><em>What I can build = (my knowledge + new knowledge) x GenAI’s capability</em></p>

<p>This, to me, is the real magic of AI. Adding small amounts to my knowledge base unlocked exponential amounts of what I could build.</p>

<h3>3. Building Intuition Through Experience</h3>

<p>One of my favorite readings from this semester was Licklider’s piece in Week 3. Here is the full quote, with emphasis added:</p>

<blockquote>“It is often said that programming for a computing machine forces one to think clearly, that it disciplines the thought process. If the user can think his problem through in advance, symbiotic association with a computing machine is not necessary. <u>However, many problems that can be thought through in advance are very difficult to think through in advance. They would be easier to solve, and they could be solved faster, through an intuitively guided trial-and error procedure in which the computer cooperated, turning up flaws in the reasoning or revealing unexpected turns in the solution.</u> Other problems simply cannot be formulated without computing-machine aid. Poincare anticipated the frustration of an important group of would-be computer users when he said, "The question is not, 'What is the answer?' <u>The question is, 'What is the question</u>?'” (Licklider, 1960, p.5)</blockquote>

<p>I saw this concept of a machine helping with the thinking process during Week 6. I had originally thought of a day-in-the life storytelling project where I moved a slider along a bar to scroll through snapshots of my day. In my head, I thought the concept was pretty cool. But when I built it out in class, the project felt lifeless and limp and not like magic. So then what would feel like magic?</p>

<p>In the middle of class, I switched projects. A party I had been to recently had a “story wall” where people wrote quotes of things attendees said during the night. It ended up being a great collaborative piece of art memorabilia for the event. <em>That</em> felt like magic. I decided to make a digital version of this using my current project as the base.</p>

<p>I had an intuition that the basic structure of my existing day-in-the-life project could still work for a timeline story wall. Because of previous experiments, I knew that I needed to tell Claude to relabel the different pieces (slider, photos, etc) in the code to align with my new idea, and that I could tell it to preserve the underlying mechanisms. I also had a much clearer idea of how to specify some of the technical aspects, thanks to the bits and pieces I had learned from previous projects. It felt SO much easier than Week 1, and the resulting project was clear and worked just as I had intended.</p>

<p>Looping this back to Licklider, Claude allowed me to quickly prototype my original day-in-the-life idea and the prototype helped me understand things that were hard for me to see in advance. I was able to refocus back on the real question of “What feels magical?” and change my idea for the better. Guided by the intuition built by previous projects, I saw that the underlying structure of my old project could translate easily into my new one. I also could vaguely guess and describe the different technical components to further target Claude toward what I wanted changed. While my intuition is far from that of an expert, I realized that the limited amount that I had built during this course made my vibe coding results significantly better.</p>

<h2>Other Thoughts</h2>

<p>This class was a wonderful experience in how to learn by doing. I enjoyed the parallel play aspect of the build time and group discussion of the readings. I didn’t include these, given the scope of my position, but I wanted to leave them here because they were also things that I learned and questioned. Maybe in the future I’ll get to explore them more:</p>

<ul>
  <li>GenAI requires human intention, lest you get lost in the flash and forget the substance. Intention is everything.</li>
  <li>Is being a vibe coder like being a PM? You’re essentially ‘managing’ the work of your ‘engineers’. Is this another way to conceptualize the expert user of AI vs the amateur? ie If you’re a technical PM you (hopefully) understand the technical language needed to direct the project better.</li>
  <li>Iterating in this class happened so fast. The process went like think-build-ask others-build-think-test-cry and reevaluate your life-think-build-test-build. I’ve never experienced a design process that moved that quickly.</li>
  <li>Vibe coding still means you have to understand the strengths and weaknesses of different AI tools. For example, Claude Code was terrible at image generation, so I used Gemini instead. I also had Google Flow generate video based on a Gemini image, which I fed back into Claude.</li>
  <li>As the weeks progressed, the discussions I was having about the readings became more and more concrete. This leads me to hypothesize that vague, all-or-nothing opinions about AI might come from not having experimented enough with tools. I’m coming out of this with a much more nuanced and grounded understanding of AI. How can we incorporate ‘learning by doing’ into all areas of study?</li>
</ul>

<h2 class="refs-title">References</h2>
<div class="refs">
  <p>Crawford, K. (2021). <em>Atlas of AI: Power, politics, and the planetary costs of artificial intelligence</em>. Yale University Press.</p>
  <p>Dreyfus, H. L. (1972). <em>What computers can’t do: A critique of artificial reason</em>. Harper &amp; Row.</p>
  <p>Licklider, J. C. R. (1960). Man-computer symbiosis. <em>IRE Transactions on Human Factors in Electronics, HFE-1</em>(1), 4–11.</p>
  <p>Wheeler, B. (2025). <em>Ai as Co-Constructor</em>. AI as Co-Constructor - Ben Wheeler. <a href="https://benjiwheeler.github.io/ai-as-co-constructor/" target="_blank" rel="noopener">https://benjiwheeler.github.io/ai-as-co-constructor/</a></p>
</div>`
  }
];
