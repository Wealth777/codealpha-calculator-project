# CodeAlpha Scientific Calculator

A responsive scientific calculator built with HTML, CSS, and JavaScript. It supports basic arithmetic, scientific functions, calculation history, keyboard input, and multiple selectable themes.

## Features

- Addition, subtraction, multiplication, and division
- Trigonometric functions: sine, cosine, and tangent
- Logarithmic and exponential functions
- Square root and exponentiation
- Pi, Euler's number, factorials, and `Ans` support
- Calculation history with selectable previous entries
- Cursor navigation within expressions
- Keyboard controls
- Five built-in interface themes
- Responsive layout for desktop and mobile devices

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Bootstrap 5.3
- Bootstrap Icons

No build tools or JavaScript frameworks are required.

## Getting Started

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Wealth777/codealpha-calculator-project.git
   ```

2. Open the project directory:

   ```bash
   cd codealpha-calculator-project
   ```

3. Open `index.html` in a browser, or start a local server:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## Usage

Use the calculator buttons or your keyboard to enter an expression, then press `=` or `Enter` to evaluate it.

### Supported keyboard controls

| Key | Action |
| --- | --- |
| `0-9` | Enter numbers |
| `.`, `+`, `-`, `*`, `/` | Enter operators |
| `Enter` | Evaluate the expression |
| `Backspace` | Delete the character before the cursor |
| `Arrow Left` / `Arrow Right` | Move the expression cursor |
| `Arrow Up` / `Arrow Down` | Browse calculation history |

Examples:

- Basic arithmetic: `12 + 8 * 2`
- Power: `2^8`
- Square root: `sqrt(144)`
- Natural logarithm: `ln(10)`
- Base-10 logarithm: `log10(100)`
- Trigonometry: `sin(pi/2)`
- Factorial: `5!`

## Project Structure

```text
codealpha-calculator-project/
├── index.html  # Calculator interface and controls
├── script.js   # Expression editing, evaluation, history, and themes
├── style.css   # Layout, themes, animations, and responsive styles
└── README.md
```

## Themes

Open the palette button in the calculator header to choose from white, blue, pink, red, or black themes.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Submit a pull request.

## Author

Created as a CodeAlpha calculator project.
