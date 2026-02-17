# ScienceMaster - 10th Standard CBSE Science Quiz Application

A comprehensive, browser-based science quiz application designed for 10th standard students following the CBSE NCERT curriculum.

## Features

- **Three Subjects**: Physics, Chemistry, and Biology (or All combined)
- **Three Difficulty Levels**: Low, Mid, and Tough
- **Comprehensive Topics Coverage**:

  **Physics:**
  - Light - Reflection and Refraction
  - Human Eye and Colourful World
  - Electricity
  - Magnetic Effects of Electric Current
  - Sources of Energy

  **Chemistry:**
  - Chemical Reactions and Equations
  - Acids, Bases and Salts
  - Metals and Non-metals
  - Carbon and its Compounds
  - Periodic Classification of Elements

  **Biology:**
  - Life Processes
  - Control and Coordination
  - How do Organisms Reproduce?
  - Heredity and Evolution
  - Our Environment

- **Interactive Quiz Interface**:
  - MCQ (Multiple Choice Questions)
  - Real-time timer tracking
  - Progress bar
  - Subject and topic labels
  - Immediate feedback on answers
  - Customizable number of questions (5, 10, 15, or 20)

- **Detailed Statistics**:
  - Overall score percentage
  - Correct/wrong answers count
  - Total time taken
  - Subject-wise performance breakdown
  - Question-by-question review with correct answers
  - Performance-based feedback

## How to Run

### Method 1: Direct Browser Open
1. Navigate to the `ScienceMaster10` folder
2. Double-click on `index.html`
3. The application will open in your default web browser

### Method 2: Local Server (Recommended)
For best experience, run with a local server:

Using Python:
```bash
cd ScienceMaster10
python -m http.server 8000
```
Then open: http://localhost:8000

Using Node.js (if installed):
```bash
cd ScienceMaster10
npx http-server -p 8000
```
Then open: http://localhost:8000

## How to Use

1. **Start Screen**:
   - Select your subject (Physics, Chemistry, Biology, or All)
   - Select difficulty level (Low, Mid, or Tough)
   - Choose number of questions (5-20)
   - Click "Start Quiz"

2. **Quiz Screen**:
   - View subject and topic for each question
   - Read questions carefully
   - Click on your answer choice
   - Correct answer highlighted in green, wrong in red
   - Click "Next Question" to proceed
   - Timer tracks your total time

3. **Results Screen**:
   - View overall score and statistics
   - See subject-wise performance breakdown
   - Review all questions with correct answers
   - Get performance-based feedback
   - Take another quiz or return home

## Project Structure

```
ScienceMaster10/
│
├── index.html         # Main HTML structure
├── styles.css         # Styling with subject-specific colors
├── app.js            # Quiz logic with subject filtering
├── questions.js      # Question bank (72 questions)
└── README.md         # This file
```

## Question Bank

The application includes **72 carefully crafted questions**:

**By Subject:**
- Physics: 24 questions
- Chemistry: 24 questions
- Biology: 24 questions

**By Difficulty (per subject):**
- Low: 8 questions (basic concepts)
- Mid: 8 questions (moderate challenge)
- Tough: 6 questions (advanced problems)

All questions are based on CBSE NCERT 10th Standard Science textbook.

## Customization

### Adding More Questions

Edit `questions.js` and add questions in this format:

```javascript
{
    subject: "Physics",      // "Physics", "Chemistry", or "Biology"
    difficulty: "Mid",       // "Low", "Mid", or "Tough"
    topic: "Electricity",
    question: "What is Ohm's Law?",
    options: ["V = IR", "I = VR", "R = VI", "V = I/R"],
    correctAnswer: 0         // Index of correct option (0-based)
}
```

### Changing Colors

Edit `styles.css` to modify subject colors:
```css
--physics-color: #4361EE;
--chemistry-color: #9B59B6;
--biology-color: #27AE60;
```

### Modifying Quiz Settings

Edit `app.js` to change:
- Performance thresholds
- Timer behavior
- Scoring logic
- Question shuffling

## Browser Compatibility

Works on all modern browsers:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari
- Opera

## Requirements

- Any modern web browser
- No internet connection required (runs completely offline)
- No installation needed

## Features Highlights

- Clean, modern UI with color-coded subjects
- Smooth animations and transitions
- Responsive design (works on all devices)
- Subject-wise performance analytics
- Comprehensive question review
- Fully offline capable

## Educational Value

Perfect for:
- CBSE 10th Standard exam preparation
- Regular practice and revision
- Self-assessment
- Concept reinforcement
- Board exam preparation

## Future Enhancements (Optional)

Potential features:
- Chapter-wise filtering
- Previous year questions
- Timed challenges
- Progress tracking
- Export results as PDF
- Detailed explanations for answers
- Difficulty-based scoring

## License

Free to use for educational purposes.

## Support

Refer to CBSE NCERT 10th Standard Science textbook for detailed topic coverage.

---

**Master Science with ScienceMaster!** 🔬🧪🧬
