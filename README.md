# ToggleSwitch Component Documentation

## Overview

The `ToggleSwitch` component is a reusable React component that provides an interactive toggle button interface. It allows users to switch between two states (ON/OFF) with a visual indication of the current state.

## Component Details

### Import

```jsx
import ToggleSwitch from "./Components/ToggleSwitch/ToggleSwitch";
```

### Props

This component does not accept any props. It manages its own internal state.

### State

- **`btnText`** (boolean): Tracks the toggle state. Defaults to `false` (OFF state).

### Features

- **Click-to-Toggle**: Click the toggle switch to toggle between ON and OFF states
- **Visual Feedback**: Displays the current state with dynamic CSS classes
- **Text Display**: Shows "ON" or "OFF" text based on the current state
- **Styled Component**: Uses CSS classes for customizable styling

## Usage

```jsx
import ToggleSwitch from "./Components/ToggleSwitch/ToggleSwitch";

function App() {
  return (
    <div>
      <ToggleSwitch />
    </div>
  );
}

export default App;
```

## Behavior

1. The component renders as a toggle switch container
2. Clicking anywhere on the switch toggles the internal state
3. The switch dynamically applies CSS classes: `on` or `off` based on the current state
4. The state text ("ON" or "OFF") updates in real-time

## CSS Classes

The component uses the following CSS classes for styling:

- `.toggle-switch`: Main container for the toggle switch
- `.switch`: The switch element that changes state
- `.switch.on`: Applied when the toggle is active (ON)
- `.switch.off`: Applied when the toggle is inactive (OFF)
- `.switch-state`: The text display element showing current state

## Styling

Styling is defined in `ToggleSwitch.css`. You can customize the appearance by modifying the CSS classes mentioned above.

## Example

```jsx
<ToggleSwitch />
```

When clicked, the toggle will switch between:

- OFF state (default) → ON state
- ON state → OFF state

The state text will update accordingly to reflect the current toggle position.
