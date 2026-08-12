# Temperature Converter

A clean, responsive temperature conversion web application built with **HTML5, CSS3, and Vanilla JavaScript**.

The application allows users to enter a temperature in Celsius, Fahrenheit, or Kelvin and instantly convert it into all three units.

## Live Demo

 deployed project URL here: [Temperature Converter](https://pratham0667.github.io/OIBSIP/WebDev-L1-TemperatureConverter/])



## Features

- Convert between **Celsius (°C), Fahrenheit (°F), and Kelvin (K)**
- Live input validation
- Supports positive and negative decimal values
- Prevents invalid non-numeric input
- Detects temperatures below absolute zero
- Displays converted values with two decimal places
- Press **Enter** to convert
- Automatically recalculates when the input unit changes
- Smooth result-reveal animations
- Accessible labels and live result updates
- Reduced-motion support for users who prefer less animation
- Responsive layout for different screen sizes

## Technologies Used

- **HTML5** — page structure and semantic markup
- **CSS3** — styling, responsive layout, transitions, and animations
- **JavaScript (Vanilla JS)** — validation, temperature calculations, and DOM updates
- **Google Fonts**
  - Jost
  - JetBrains Mono

## Temperature Formulas

The converter uses Celsius as the internal reference unit.

### Fahrenheit → Celsius

```text
°C = (°F − 32) × 5/9
```

### Kelvin → Celsius

```text
°C = K − 273.15
```

### Celsius → Fahrenheit

```text
°F = (°C × 9/5) + 32
```

### Celsius → Kelvin

```text
K = °C + 273.15
```

## Absolute Zero Validation

The application prevents temperatures below absolute zero:

| Unit | Absolute Zero |
|---|---:|
| Celsius | −273.15 °C |
| Fahrenheit | −459.67 °F |
| Kelvin | 0 K |

If a value below the physical lower limit is entered, the application displays an error message instead of producing a conversion.

## Project Structure

```text
temperature-converter/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

1. Enter a numeric temperature.
2. Select the input unit:
   - °C
   - °F
   - K
3. Click **Convert**.
4. The application converts the input through Celsius.
5. The result is displayed in Celsius, Fahrenheit, and Kelvin.
6. Invalid values or temperatures below absolute zero are rejected.

## Validation

The input accepts numeric values such as:

```text
21
-40
21.5
-273.15
```

Invalid examples include:

```text
abc
21°C
hello
```

The JavaScript validates the input while the user types and disables the Convert button when the value is not numeric.

## Design

The interface uses a minimal thermal-data aesthetic with:

- Warm off-white background
- Black conversion card
- Beige primary accent
- Rounded controls
- Jost for display text
- JetBrains Mono for technical labels
- Subtle transitions and staggered result animations

## Accessibility

The project includes several accessibility considerations:

- Proper `<label>` elements for form controls
- ARIA description for input errors
- ARIA live region for conversion results
- Keyboard support through the Enter key
- Visible focus states
- Reduced-motion support through `prefers-reduced-motion`



## Author

**Pratham Pai**

Engineering student and aspiring full-stack developer.

GitHub: `https://github.com/pratham0667`

Portfolio: `https://pratham0667.github.io/`

---

Built with HTML, CSS, and JavaScript.
