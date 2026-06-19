import { motion } from "framer-motion";
import { 
  Lightbulb, 
  History, 
  Ruler, 
  Brain, 
  Sparkles,
  Triangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function EducationalSection() {
  const topics = [
    {
      id: "what-is-golden-ratio",
      icon: Sparkles,
      title: "What is the Golden Ratio?",
      content: `The golden ratio, often denoted by the Greek letter φ (phi), is approximately equal to 1.618033988749895. It's a special number that appears when a line is divided into two parts such that the whole length divided by the longer part equals the longer part divided by the shorter part.

Mathematically: (a + b) / a = a / b = φ ≈ 1.618

This ratio has fascinated mathematicians, artists, and scientists for millennia due to its unique mathematical properties and its frequent appearance in nature.`,
    },
    {
      id: "history",
      icon: History,
      title: "Historical Significance",
      content: `The golden ratio has been studied since ancient times:

• Ancient Greeks: Euclid first described the golden ratio around 300 BCE in his work "Elements," calling it the "extreme and mean ratio."

• Renaissance: Leonardo da Vinci illustrated the golden ratio in his artwork and anatomical drawings. He called it the "divine proportion."

• Modern Era: The ratio continues to be studied in mathematics, art, architecture, and even financial markets.

Famous structures like the Parthenon in Athens and artworks like the Mona Lisa are believed to incorporate the golden ratio in their proportions.`,
    },
    {
      id: "facial-proportions",
      icon: Ruler,
      title: "Golden Ratio in Facial Proportions",
      content: `Studies suggest that faces considered attractive often exhibit proportions close to the golden ratio:

• Face Length to Width: An ideal face is about 1.618 times longer than it is wide.

• Eye Spacing: The distance between the eyes ideally relates to the eye width by the golden ratio.

• Nose and Mouth: The width of the nose compared to the width of the mouth often approximates φ.

• Vertical Divisions: The face can be divided into thirds (hairline to eyebrows, eyebrows to nose tip, nose tip to chin) with proportions relating to the golden ratio.

However, beauty is subjective and cultural standards vary widely.`,
    },
    {
      id: "in-nature",
      icon: Triangle,
      title: "The Golden Ratio in Nature",
      content: `The golden ratio appears frequently in natural forms:

• Fibonacci Sequence: Each number is the sum of the two preceding ones (1, 1, 2, 3, 5, 8, 13...). The ratio between consecutive Fibonacci numbers approaches φ.

• Spiral Patterns: Nautilus shells, hurricanes, and galaxies often follow golden spiral patterns.

• Plant Growth: The arrangement of leaves, seeds in sunflowers, and pine cone scales often follow Fibonacci patterns.

• Human Body: Proportions of fingers, arms, and other body parts sometimes approximate the golden ratio.`,
    },
    {
      id: "how-we-measure",
      icon: Brain,
      title: "How We Measure Your Face",
      content: `Our analysis uses advanced AI technology:

• MediaPipe Face Mesh: We use Google's MediaPipe to detect 468 precise facial landmarks in real-time.

• Key Measurements: We analyze 5 critical facial proportions:
  1. Face height to width ratio
  2. Eye spacing relative to eye width
  3. Nose to mouth proportions
  4. Mouth to nose width ratio
  5. Lower face proportions

• Scoring: Each measurement is compared to the golden ratio (1.618), and a score is calculated based on how close the ratio is to φ.

• Overall Score: Your final score is the average of all individual measurements, scaled from 0-100.`,
    },
    {
      id: "disclaimer",
      icon: Lightbulb,
      title: "Important Disclaimer",
      content: `While the golden ratio is mathematically fascinating, it's crucial to understand:

• Beauty is Subjective: Attractiveness cannot be reduced to mathematical ratios. Cultural, personal, and contextual factors all play significant roles.

• Entertainment Purpose: This tool is designed for educational and entertainment purposes only. It should not be used to make judgments about beauty or self-worth.

• Limitations: Face detection technology has limitations and may not work equally well for all face types, lighting conditions, or camera angles.

• Self-Acceptance: Every face is unique and beautiful in its own way. Mathematical ratios are just one lens through which to view facial structure.`,
    },
  ];

  return (
    <section className="px-4 md:px-8 py-12 md:py-16">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-3">
            Learn About the Golden Ratio
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the fascinating history and science behind the divine proportion 
            and how it relates to facial aesthetics.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {topics.map((topic, index) => (
                  <AccordionItem key={topic.id} value={topic.id}>
                    <AccordionTrigger 
                      className="text-left"
                      data-testid={`accordion-trigger-${index}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-md bg-primary/10">
                          <topic.icon className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium">{topic.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="pl-12 pr-4 pb-2 text-muted-foreground whitespace-pre-line leading-relaxed">
                        {topic.content}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 p-6 rounded-lg bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/20">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">The Divine Proportion</h3>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  The golden ratio (φ) can be derived from the Fibonacci sequence. As you go 
                  further in the sequence, the ratio between consecutive numbers approaches 1.618...
                </p>
                <div className="font-mono text-sm bg-background/50 p-3 rounded-md overflow-x-auto">
                  <div>1 ÷ 1 = 1.000</div>
                  <div>2 ÷ 1 = 2.000</div>
                  <div>3 ÷ 2 = 1.500</div>
                  <div>5 ÷ 3 = 1.667</div>
                  <div>8 ÷ 5 = 1.600</div>
                  <div>13 ÷ 8 = 1.625</div>
                  <div>21 ÷ 13 = 1.615</div>
                  <div>34 ÷ 21 = 1.619</div>
                  <div className="text-primary font-semibold">... → φ = 1.618033988749895...</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
