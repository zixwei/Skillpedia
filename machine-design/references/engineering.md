# Engineering: what to calculate, what to check, what fools people

Contents: order of work, checks by kind of machine, checks every project needs, traps, sanity checks.

## Order of work

1. **Duty.** What it must do at its rated point, its worst point, and when something goes wrong (jam, power loss, dropped load, short circuit, wrong assembly).
2. **Whole-machine sums.** Force, power, heat, flow and mass balances that must close. A table of operating points, hot day and cold day included.
3. **Main parts.** Sizes that set the layout: shafts, gears, cylinders, frames, motors, walls.
4. **Behavior.** Vibration, deflection, stability, temperature, noise, time to start and stop.
5. **Proof.** Every solver against a textbook case, and the whole method against a real product of the same kind. State the error. This is the strongest paragraph in the report.

Pick recognized methods and name them: ISO 281 bearings, ISO 6336 or AGMA gears, VDI 2230 bolts, EN 1993 or AISC steel, ASME B31 and VIII pressure, ISO 21940 balance, API standards for
rotating equipment, ISO 13849 or IEC 62061 for safety functions, ISO 12100 for risk. Use the allowables that go with the method.

## By kind of machine

| Kind | Usually decides the design | Easily forgotten |
|---|---|---|
| Rotating machines | critical speeds, twist modes, bearing life, burst speed, thrust balance | real inertias, fault torque, overspeed after load loss, oil while coasting down |
| Gear and belt drives | tooth contact and bending, heat, shaft bending | load spreading across the face, start torque, how it is lubricated at crawling speed |
| Lifting and moving | static and fatigue strength, stability, brakes | what holds the load when power fails, side loads, rope or chain life, the operator's position |
| Robots and mechanisms | stiffness at the tip, actuator torque at full reach, repeatability | reflected inertia, cable routing, hard stops, singular positions |
| Frames and structures | deflection, buckling, connections, natural frequency | lifting points, wind and earthquake, bolt access, the ground it stands on |
| Pressure and process | wall, relief sizing, nozzle loads | thermal growth, draining and venting, relief discharge, isolation for service |
| Vehicles | load transfer, suspension loads, braking, stability | crash and rollover loads, service access, sealing |
| Products and enclosures | wall thickness, tooling draft, tolerances, drop, heat | assembly order, screw bosses, cable strain relief, repair |
| Electrical parts of any machine | fault current, voltage drop, clearances, heat | who can detect an earth fault, working space, backup time |

## Checks every project needs

- **Held up.** Every part has a load path to the ground. List supports explicitly, both ends.
- **Goes together.** Assembly order exists, tools reach every bolt, heavy parts can be lifted, the biggest item fits through its opening with its fittings on.
- **Comes apart.** What must be removed to change the parts that wear, and does anything fixed stand in the way?
- **Grows.** Hot parts and cold parts move. Something must slide or flex, and the cold setting must be written down.
- **Breathes and drains.** Every flow has an inlet and an outlet, in every operating state. Every tank and casing drains.
- **Fails safely.** For each energy source: what stops it, what sees that it failed, and does that sensor still work after the failure it is meant to catch?
- **Joints.** Friction joints: slip under the worst fault, bolt stress while tightening, pressure under the washer, thread engagement.
- **Natural frequencies** at least 10 % clear of a shaft's own speed for twist, 15 to 20 % for bending and for supports, and clear of what excites the part: blade or tooth counts times speed,
  several modes deep and not only the first.

## Traps that all looked fine on screen

- **A limit set after seeing the value.** A vibration sat 9.7 % clear, so the limit was 9 %. The usual limit is 10 %. The same thing hides in a softer safety factor on one of two equal joints.
- **Guessed inertia.** A rotor estimated from its size had almost twice the real inertia once drawn, which moved a vibration onto running speed. Weigh, then recalculate.
- **Each part passes alone, the assembly does not.** Feet, frame and base were each stiff enough. Together the machine swayed at almost its running speed. Model the chain: part, support, base, ground.
- **Springs at the wrong height.** Mounts put into the sum at floor level instead of at the axis hide how a tall support twists the base.
- **"Rigid" boxes.** A sheet metal box treated as a block turned out to be seven times softer, with panel modes in the forbidden band.
- **The same margin on two bases.** Burst speed over running speed passed, over the certified limit it failed. Fix one basis for the whole project.
- **Protection that dies with the fault.** Speed was measured only at the far end of a shaft. If the shaft broke, nothing would see the runaway end.
- **A state nobody drew.** At no load a compressor had to dump a large flow, and there was no pipe for it. Walk through start, idle, full load, trip, coast-down and washing.
- **A fuse that makes it worse.** A shear pin protects a gearbox and lets a turbine run away. Ask what the machine does after the weak link goes.
- **Right formula, wrong range.** A friction formula for slow gears gave a false alarm at high speed. Check the validity range before believing a result, good or bad.
- **Oversized by the brief.** A pump half again too large came from a number typed into the brief. Designers should challenge inputs.
- **Hot air into the intake, a module in front of the door the engine leaves by.** Layout faults only show when the sections are seen together.

## Sanity checks on the whole

Compare weight, size, efficiency, power density and price-driving features with a real machine of the same kind. If yours is much heavier or better, find out why before anyone else does. A
model 50 % heavier than the real article usually means walls and forgings nobody would make. Say so if it stays.

Read all margins once more at the end. Many checks passing by a percent or two is a finding of its own, and belongs in the report.
