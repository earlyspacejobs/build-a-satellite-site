const guideBooks=[
 [
  "2.0 Complete Spacecraft Platforms - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/platforms/"
 ],
 [
  "3.0 Power - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/power-subsystems/"
 ],
 [
  "4.0 In-Space Propulsion - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/in-space_propulsion/"
 ],
 [
  "5.0 Guidance, Navigation, and Control - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/guidance-navigation-and-control/"
 ],
 [
  "6.0 Structures, Materials, and Mechanisms - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/structures-materials-and-mechanisms/"
 ],
 [
  "7.0 Thermal Control - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/"
 ],
 [
  "8.0 Small Spacecraft Avionics - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/small-spacecraft-avionics/"
 ],
 [
  "9.0 Communications - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/soa-communications/"
 ],
 [
  "10.0 Integration, Launch, and Deployment - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/integration-launch-and-deployment/"
 ],
 [
  "11.0 Ground Data Systems and Mission Operations - NASA",
  "https://www.nasa.gov/smallsat-institute/sst-soa/ground-data-systems-and-mission-operations/"
 ],
 [
  "Systems Engineering Handbook - NASA",
  "https://www.nasa.gov/reference/systems-engineering-handbook/"
 ],
 [
  "Basics of Spaceflight: Glossary - NASA Science",
  "https://science.nasa.gov/learn/basics-of-space-flight/glossary/"
 ],
 [
  "Landsat Glossary | U.S. Geological Survey",
  "https://www.usgs.gov/landsat-missions/landsat-glossary"
 ],
 [
  "Chapter 12: Science Instruments - NASA Science",
  "https://science.nasa.gov/learn/basics-of-space-flight/chapter12-1/"
 ],
 [
  "Chapter 11: Onboard Systems - NASA Science",
  "https://science.nasa.gov/learn/basics-of-space-flight/chapter11-1/"
 ],
 [
  "Appendix B: Glossary - NASA",
  "https://www.nasa.gov/reference/appendix-b-glossary/"
 ],
 [
  "NIST Technical Note 1297 | NIST",
  "https://www.nist.gov/pml/nist-technical-note-1297"
 ],
 [
  "Chapter 10: Telecom - NASA Science",
  "https://science.nasa.gov/learn/basics-of-space-flight/chapter10-1/"
 ],
 [
  "Chapter 3: Gravity & Mechanics - NASA Science",
  "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-1/"
 ],
 [
  "Chapter 6: Electromagnetics - NASA Science",
  "https://science.nasa.gov/learn/basics-of-space-flight/chapter6-1/"
 ],
 [
  "NIST • Encryption",
  "https://csrc.nist.gov/glossary/term/encryption"
 ],
 [
  "NIST • Authentication",
  "https://csrc.nist.gov/glossary/term/authentication"
 ],
 [
  "NIST • Data integrity",
  "https://csrc.nist.gov/glossary/term/data_integrity"
 ]
]
const fieldNotes={
 "Satellite": [
  "What object does it orbit?",
  0,
  14,
  0
 ],
 "Spacecraft": [
  "Which functions must work beyond Earth?",
  0,
  14,
  0
 ],
 "Satellite bus": [
  "Which services does the payload need?",
  0,
  14,
  0
 ],
 "Payload": [
  "What measurement or service defines mission success?",
  0,
  14,
  0
 ],
 "Mission objective": [
  "How will the team measure success?",
  15,
  10
 ],
 "Requirement": [
  "Can the team demonstrate compliance?",
  15,
  10,
  15
 ],
 "Systems engineering": [
  "Which subsystem limits mission performance?",
  15,
  10,
  15
 ],
 "Systems engineering, integration and test": [
  "Which test reveals an interface mismatch?",
  15,
  10
 ],
 "Systems engineering and program management": [
  "How does a design change affect cost and delivery?",
  15,
  10
 ],
 "Program management": [
  "Which tasks depend on a late delivery?",
  15,
  10
 ],
 "Work breakdown structure": [
  "Which deliverable owns this work?",
  15,
  10,
  15
 ],
 "Interface": [
  "What crosses this boundary and in which direction?",
  15,
  10,
  15
 ],
 "Trade study": [
  "Which criterion changes the preferred design?",
  15,
  10,
  15
 ],
 "Mass budget": [
  "How much launch mass remains?",
  15,
  10
 ],
 "Margin": [
  "How much headroom remains at peak demand?",
  15,
  10,
  15
 ],
 "Redundancy": [
  "Can one failure disable both paths?",
  15,
  10
 ],
 "Milestone": [
  "What evidence permits the next phase?",
  15,
  10,
  15
 ],
 "Risk": [
  "How likely is the event and how severe is its impact?",
  15,
  10,
  15
 ],
 "Configuration management": [
  "Which version flew?",
  15,
  10,
  15
 ],
 "Baseline": [
  "Which approved design is the comparison point?",
  15,
  10,
  15
 ],
 "Subsystem": [
  "What does this group supply to its neighbors?",
  15,
  10,
  15
 ],
 "Experiment": [
  "What would disprove the hypothesis?",
  15,
  10
 ],
 "Assembly, integration and test": [
  "Can the assembled system complete a mission sequence?",
  8,
  10
 ],
 "Ground support equipment": [
  "Can the test equipment damage flight hardware?",
  8,
  10
 ],
 "Electrical ground support equipment": [
  "Can the simulator reproduce a power fault?",
  8,
  10
 ],
 "Mechanical ground support equipment": [
  "Where can a fixture safely support the spacecraft?",
  8,
  10
 ],
 "Verification": [
  "Which requirement does the evidence satisfy?",
  8,
  10
 ],
 "Validation": [
  "Will the result solve the user’s problem?",
  8,
  10
 ],
 "Integration": [
  "Do both ends use the same units?",
  8,
  10,
  8
 ],
 "Functional test": [
  "What output should a known input produce?",
  8,
  10
 ],
 "Qualification": [
  "How far beyond expected conditions was the design tested?",
  8,
  10,
  8
 ],
 "Acceptance test": [
  "Did this particular unit pass?",
  8,
  10
 ],
 "Vibration test": [
  "Which frequencies amplify motion?",
  8,
  10
 ],
 "Thermal vacuum test": [
  "Does the unit operate at both temperature limits in vacuum?",
  8,
  10
 ],
 "Cleanroom": [
  "How are particles kept off the optics?",
  8,
  10
 ],
 "Contamination": [
  "What residue could alter a measurement?",
  8,
  10
 ],
 "Traceability": [
  "Can each requirement be followed to test evidence?",
  8,
  10
 ],
 "Critical path": [
  "Which delay moves the finish date?",
  8,
  10
 ],
 "Test fixture": [
  "Does the fixture change the measured response?",
  8,
  10
 ],
 "Structures and mechanisms subsystem": [
  "What carries launch loads and what must move later?",
  4,
  8
 ],
 "Structure": [
  "Where do launch forces enter the frame?",
  4,
  8,
  4
 ],
 "Sandwich panel": [
  "How does core thickness affect bending stiffness?",
  4,
  8
 ],
 "Honeycomb core": [
  "Can the core carry shear without crushing?",
  4,
  8
 ],
 "Face sheet": [
  "Which skin is in tension during bending?",
  4,
  8
 ],
 "Load path": [
  "Where does force pass through a joint?",
  4,
  8
 ],
 "Stiffness": [
  "How far does the assembly deflect under load?",
  4,
  8,
  4
 ],
 "Stress": [
  "Where is force concentrated over a small area?",
  4,
  8,
  4
 ],
 "Strain": [
  "How much does length change relative to the original?",
  4,
  8,
  4
 ],
 "Resonance": [
  "Does excitation coincide with a natural frequency?",
  4,
  8
 ],
 "Vibration isolator": [
  "Which frequencies reach the instrument?",
  4,
  8
 ],
 "Damping": [
  "How quickly does motion decay?",
  4,
  8
 ],
 "Mechanism": [
  "What prevents binding during motion?",
  4,
  8,
  4
 ],
 "Deployment": [
  "How is full extension confirmed?",
  4,
  8,
  4
 ],
 "Pyrotechnic device": [
  "What release shock reaches nearby hardware?",
  4,
  8
 ],
 "Hinge": [
  "How much torque opens the joint?",
  4,
  8,
  4
 ],
 "Latch": [
  "How do sensors confirm engagement?",
  4,
  8
 ],
 "Actuator": [
  "Is there enough force at low temperature?",
  4,
  8,
  4
 ],
 "Gimbal": [
  "Can the instrument track without turning the bus?",
  4,
  8,
  4
 ],
 "Optical bench": [
  "How does temperature change optical alignment?",
  4,
  8
 ],
 "Thermal control subsystem": [
  "Which component sets the tightest temperature limit?",
  5,
  14
 ],
 "Conduction": [
  "How much heat reaches the mounting plate?",
  5,
  14,
  5
 ],
 "Thermal radiation": [
  "Which surfaces exchange heat across vacuum?",
  5,
  14,
  5
 ],
 "Radiator": [
  "Does the surface have a clear view of cold space?",
  5,
  14,
  5
 ],
 "Multilayer insulation": [
  "Where could compressed layers conduct heat?",
  5,
  14
 ],
 "Heat pipe": [
  "How does liquid return to the hot end?",
  5,
  14,
  5
 ],
 "Cryogenics": [
  "What heat leaks into the cold stage?",
  5,
  14
 ],
 "Cryocooler": [
  "Where does the rejected heat go?",
  5,
  14,
  5
 ],
 "Fluid loop": [
  "What happens if flow slows?",
  5,
  14,
  5
 ],
 "Heat exchanger": [
  "How much heat moves between streams?",
  5,
  14,
  5
 ],
 "Thermoelectric cooler": [
  "How is heat removed from the hot side?",
  5,
  14
 ],
 "Heater": [
  "How much energy is needed during eclipse?",
  5,
  14,
  5
 ],
 "Thermostat": [
  "At what temperatures does it switch on and off?",
  5,
  14,
  5
 ],
 "Thermistor": [
  "How is resistance translated into temperature?",
  5,
  14
 ],
 "Phase change material": [
  "Does the transition occur inside the allowed range?",
  5,
  14,
  5
 ],
 "Latent heat": [
  "How much energy can the material absorb while melting?",
  5,
  14
 ],
 "Sunshield": [
  "Which Sun angles expose the instrument?",
  5,
  14,
  5
 ],
 "Thermal expansion": [
  "How much does the alignment shift as parts warm?",
  5,
  14,
  5
 ],
 "Emissivity": [
  "How efficiently does the coating radiate heat?",
  5,
  14,
  5
 ],
 "Thermal balance": [
  "When does heat input equal output?",
  5,
  14
 ],
 "Electrical power subsystem": [
  "Can generation and storage meet peak demand?",
  1,
  14
 ],
 "Solar array": [
  "How does Sun angle affect output?",
  1,
  14,
  1
 ],
 "Solar cell": [
  "How does temperature affect conversion efficiency?",
  1,
  14,
  1
 ],
 "Solar array drive assembly": [
  "Can the array follow the Sun through a slew?",
  1,
  14
 ],
 "Thermionic converter": [
  "What temperature enables electron emission?",
  1,
  14
 ],
 "Fuel cell": [
  "How long will the reactants last?",
  1,
  14,
  1
 ],
 "Power distribution": [
  "Which loads can be disconnected independently?",
  1,
  14,
  1
 ],
 "Power bus": [
  "What happens when several loads turn on together?",
  1,
  14
 ],
 "Voltage regulator": [
  "How steady is output during a load change?",
  1,
  14
 ],
 "Voltage": [
  "What potential difference appears at the load?",
  1,
  14,
  1
 ],
 "Current": [
  "How much charge passes each second?",
  1,
  14,
  1
 ],
 "Resistance": [
  "How much voltage drops along the wire?",
  1,
  14,
  1
 ],
 "Resistive load": [
  "How much power becomes heat?",
  1,
  14
 ],
 "Watt": [
  "What is the instantaneous power demand?",
  1,
  14,
  1
 ],
 "Watt-hour": [
  "How long can stored energy support a given load?",
  1,
  14
 ],
 "Battery": [
  "Can the battery cover the longest eclipse?",
  1,
  14,
  1
 ],
 "Depth of discharge": [
  "What fraction of capacity is used each cycle?",
  1,
  14,
  1
 ],
 "Charge controller": [
  "When should charging stop?",
  1,
  14
 ],
 "Wire harness": [
  "How much voltage is lost across the cable run?",
  1,
  14
 ],
 "Connector": [
  "How is correct pin alignment confirmed?",
  1,
  14
 ],
 "Capacitor": [
  "How much charge is stored at operating voltage?",
  1,
  14,
  1
 ],
 "Power electronics": [
  "How much energy is lost during conversion?",
  1,
  14
 ],
 "DC-to-DC converter": [
  "Can the converter maintain the required output rail?",
  1,
  14
 ],
 "Eclipse": [
  "How long must batteries support the mission?",
  1,
  14,
  1
 ],
 "Power budget": [
  "Which loads can run simultaneously?",
  1,
  14
 ],
 "Circuit breaker": [
  "Which circuit opens during an overload?",
  1,
  14
 ],
 "Attitude control subsystem": [
  "Which actuator can correct the pointing error?",
  3,
  14,
  14
 ],
 "Attitude": [
  "Relative to which frame is orientation measured?",
  3,
  14,
  3
 ],
 "Attitude determination and control system": [
  "How does the controller use the attitude estimate?",
  3,
  14,
  3
 ],
 "Guidance, navigation and control": [
  "How does the flight path drive steering commands?",
  3,
  14
 ],
 "Star tracker": [
  "How do field of view and rotation rate affect star identification?",
  3,
  14,
  3
 ],
 "Horizon sensor": [
  "How does the sensor locate the edge of Earth?",
  3,
  14,
  3
 ],
 "Sun sensor": [
  "What reference is available during eclipse?",
  3,
  14,
  3
 ],
 "Magnetometer": [
  "How do onboard currents bias the field reading?",
  3,
  14,
  3
 ],
 "Global Positioning System": [
  "How does clock error affect the position estimate?",
  3,
  14,
  3
 ],
 "Inertial measurement unit": [
  "How are rotational and linear measurements combined?",
  3,
  14,
  3
 ],
 "Inertial reference unit": [
  "How does drift build between external updates?",
  3,
  14,
  3
 ],
 "Gyroscope": [
  "How quickly does rate bias accumulate into angle error?",
  3,
  14,
  3
 ],
 "Accelerometer": [
  "How is a small acceleration distinguished from bias?",
  3,
  14,
  3
 ],
 "Bearing and power transfer assembly": [
  "How does power cross the rotating joint?",
  3,
  14
 ],
 "Reaction wheel": [
  "What happens when wheel speed reaches its limit?",
  3,
  14,
  3
 ],
 "Angular momentum": [
  "How is momentum exchanged between wheel and bus?",
  3,
  14,
  3
 ],
 "Torque": [
  "What lever arm produces the required rotation?",
  3,
  14,
  3
 ],
 "Magnetorquer": [
  "Which torque directions are available in the local magnetic field?",
  3,
  14,
  3
 ],
 "Spin stabilization": [
  "How steady is the spin axis?",
  3,
  14,
  3
 ],
 "Feedback control": [
  "How does the measured error change the next command?",
  3,
  14
 ],
 "Control loop": [
  "What delay could cause oscillation?",
  3,
  14
 ],
 "Jitter": [
  "How much image blur occurs during exposure?",
  3,
  14,
  3
 ],
 "Pointing accuracy": [
  "How far is the actual sightline from the target?",
  3,
  14,
  3
 ],
 "Slew": [
  "How long does the turn and settling take?",
  3,
  14,
  3
 ],
 "Encoder": [
  "How small a motion can be measured?",
  3,
  14
 ],
 "Positioner": [
  "How repeatably does it return to a commanded angle?",
  3,
  14
 ],
 "Roll": [
  "Which reference defines the longitudinal axis?",
  3,
  14,
  3
 ],
 "Pitch": [
  "Which reference defines the lateral axis?",
  3,
  14
 ],
 "Yaw": [
  "Which reference defines the vertical axis?",
  3,
  14
 ],
 "Nadir": [
  "Which direction points directly down from the spacecraft?",
  3,
  14,
  3
 ],
 "Orbit": [
  "How does speed change along the path?",
  11,
  18,
  11
 ],
 "Low Earth orbit": [
  "How often can a station see the spacecraft?",
  11,
  18
 ],
 "Geostationary orbit": [
  "Why must the orbit be equatorial and circular?",
  11,
  18
 ],
 "Polar orbit": [
  "Which latitudes can the satellite observe?",
  11,
  18
 ],
 "Sun-synchronous orbit": [
  "How consistent is local solar time across passes?",
  11,
  18
 ],
 "Inclination": [
  "How is the plane tilted relative to the equator?",
  11,
  18,
  11
 ],
 "Apogee": [
  "How slowly does the spacecraft move at its highest point?",
  11,
  18
 ],
 "Perigee": [
  "How much drag occurs at the lowest point?",
  11,
  18
 ],
 "Orbital period": [
  "How long between successive revolutions?",
  11,
  18
 ],
 "Delta-v": [
  "How much velocity change remains available?",
  11,
  18
 ],
 "Station keeping": [
  "How often must drift be corrected?",
  11,
  18
 ],
 "Propulsion": [
  "Which maneuvers drive sizing?",
  2,
  14,
  2
 ],
 "Propellant": [
  "How much usable mass remains?",
  2,
  14,
  2
 ],
 "Propellant tank": [
  "How is pressure kept within limits?",
  2,
  14,
  2
 ],
 "Feed system": [
  "What controls flow to the engine?",
  2,
  14,
  2
 ],
 "Valve": [
  "Can flow be isolated after shutdown?",
  2,
  14,
  2
 ],
 "Thruster": [
  "What impulse does one pulse deliver?",
  2,
  14,
  2
 ],
 "Thrust": [
  "How much acceleration results at the current mass?",
  2,
  14,
  2
 ],
 "Specific impulse": [
  "How effectively does propellant weight flow produce thrust?",
  2,
  14,
  2
 ],
 "Nozzle": [
  "How does expansion change exhaust speed?",
  2,
  14,
  2
 ],
 "Solid rocket motor": [
  "How does grain geometry affect the burn?",
  2,
  14
 ],
 "Oxidizer": [
  "How much is needed for the chosen fuel?",
  2,
  14,
  2
 ],
 "Pressurant": [
  "How is tank pressure maintained as propellant drains?",
  2,
  14,
  2
 ],
 "Electric propulsion": [
  "How does available electrical power limit thrust?",
  2,
  14,
  2
 ],
 "Solar sail": [
  "How does sail angle change acceleration?",
  2,
  14,
  2
 ],
 "Radiation pressure": [
  "How much force does reflected sunlight exert?",
  2,
  14,
  2
 ],
 "Telemetry, tracking and command": [
  "Which links carry health data and commands?",
  9,
  17
 ],
 "Telemetry": [
  "Which reading first signals a fault?",
  9,
  17,
  9
 ],
 "Tracking": [
  "How do range and Doppler constrain motion?",
  9,
  17,
  9
 ],
 "Command": [
  "How is execution confirmed?",
  9,
  17,
  9
 ],
 "Ground station": [
  "When does the station have line of sight?",
  9,
  17,
  9
 ],
 "Uplink": [
  "What command rate is sustainable?",
  9,
  17,
  9
 ],
 "Downlink": [
  "Can all stored images be sent during a pass?",
  9,
  17,
  9
 ],
 "Radio frequency": [
  "Which frequencies carry the information?",
  7,
  17,
  7
 ],
 "Antenna": [
  "How does orientation affect signal strength?",
  7,
  17,
  7
 ],
 "Reflector": [
  "How accurately must the surface hold its shape?",
  7,
  17,
  7
 ],
 "Horn antenna": [
  "How does the opening affect beam width?",
  7,
  17,
  7
 ],
 "Feed": [
  "How evenly is the dish illuminated?",
  7,
  17,
  7
 ],
 "Coaxial cable": [
  "How much signal is lost along the cable?",
  7,
  17
 ],
 "Waveguide": [
  "Which frequencies propagate through the guide?",
  7,
  17,
  7
 ],
 "Phased array": [
  "How do element phases steer the beam?",
  7,
  17,
  7
 ],
 "Beamforming": [
  "Which delays reinforce the desired direction?",
  7,
  17
 ],
 "Reconfigurable surface": [
  "How does the surface redirect an incoming wave?",
  7,
  17
 ],
 "Power splitter": [
  "How much power reaches each output?",
  7,
  17
 ],
 "Transponder": [
  "Which frequency is returned to Earth?",
  7,
  17,
  7
 ],
 "Transmitter": [
  "How much power reaches the antenna?",
  7,
  17,
  7
 ],
 "Receiver": [
  "What is the weakest usable signal?",
  7,
  17,
  7
 ],
 "Transceiver": [
  "Can it send and receive at the same time?",
  7,
  17,
  7
 ],
 "Modem": [
  "How are bits recovered from the signal?",
  7,
  17,
  7
 ],
 "Modulation": [
  "Which property of the wave carries data?",
  7,
  17,
  7
 ],
 "Carrier wave": [
  "How stable is the unmodulated frequency?",
  7,
  17
 ],
 "Amplifier": [
  "When does the output begin to distort?",
  7,
  17,
  7
 ],
 "Gain": [
  "What input or reference is used for the ratio?",
  7,
  17,
  7
 ],
 "Upconverter": [
  "Which higher frequency reaches the transmit chain?",
  7,
  17,
  7
 ],
 "Downconverter": [
  "Which lower frequency reaches the processor?",
  7,
  17,
  7
 ],
 "Optical communication": [
  "How tightly must the laser be pointed?",
  7,
  17,
  7
 ],
 "Link budget": [
  "What margin remains after all losses?",
  7,
  17,
  7
 ],
 "Doppler shift": [
  "How does relative motion shift the received frequency?",
  7,
  17
 ],
 "Signal chain": [
  "Where can distortion enter the measurement?",
  6,
  7
 ],
 "Signal processing": [
  "Which features must processing preserve?",
  6,
  7,
  7
 ],
 "Filter": [
  "What range of frequencies passes through?",
  6,
  7,
  7
 ],
 "Multiplexer": [
  "How are channels separated at the receiver?",
  6,
  7
 ],
 "Noise": [
  "What limits detection of faint signals?",
  6,
  7,
  7
 ],
 "Signal-to-noise ratio": [
  "How does averaging affect the ratio?",
  6,
  7,
  7
 ],
 "Bandwidth": [
  "How wide is the usable frequency range?",
  6,
  7,
  6
 ],
 "Frequency": [
  "How many cycles occur each second?",
  6,
  7,
  6
 ],
 "Clock": [
  "How fast does the time reference drift?",
  6,
  7,
  6
 ],
 "Synchronization": [
  "How closely must clocks agree?",
  6,
  7,
  6
 ],
 "Timestamp": [
  "When was the sample taken relative to the exposure?",
  6,
  7
 ],
 "Digital electronics": [
  "Which voltage levels represent bits?",
  6,
  7
 ],
 "Analog-to-digital converter": [
  "How many codes represent the input range?",
  6,
  7
 ],
 "Sampling rate": [
  "Can rapid changes be captured without aliasing?",
  6,
  7
 ],
 "Quantization": [
  "How much rounding error does one step introduce?",
  6,
  7
 ],
 "Bit depth": [
  "How many levels can each pixel represent?",
  6,
  7
 ],
 "Data storage": [
  "How much data accumulates between contacts?",
  6,
  7,
  6
 ],
 "Compression": [
  "What information is lost if file size is reduced?",
  6,
  7,
  6
 ],
 "Data packet": [
  "Which header identifies the source?",
  6,
  7
 ],
 "Flight software": [
  "Which tasks must run before their deadlines?",
  6,
  14,
  6
 ],
 "Payload software": [
  "How is an observation triggered?",
  6,
  14
 ],
 "Central processing unit": [
  "How long does one processing cycle take?",
  6,
  14
 ],
 "Onboard computer": [
  "What survives a processor reset?",
  6,
  14,
  6
 ],
 "Computer software configuration item": [
  "Which software build was tested?",
  6,
  14
 ],
 "Algorithm": [
  "Which inputs can cause an incorrect result?",
  6,
  14
 ],
 "Safe mode": [
  "Which loads remain powered after a fault?",
  6,
  14
 ],
 "Fault detection, isolation and recovery": [
  "How is a failed unit isolated?",
  6,
  14
 ],
 "Encryption": [
  "Who can read the protected message?",
  20,
  6,
  6
 ],
 "Authentication": [
  "How is the sender’s identity checked?",
  21,
  6
 ],
 "Data integrity": [
  "How is an unintended change detected?",
  22,
  6
 ],
 "Version control": [
  "Which revision introduced a change?",
  6,
  14,
  6
 ],
 "Regression test": [
  "Which previously working behavior must be retested?",
  6,
  14
 ],
 "Real-time system": [
  "What happens when a deadline is missed?",
  6,
  14
 ],
 "Simulation": [
  "How closely does the model match measured behavior?",
  6,
  14
 ],
 "Aperture": [
  "How much light reaches the detector?",
  13,
  19,
  13
 ],
 "Stray light": [
  "Which unwanted paths reach the image plane?",
  13,
  19
 ],
 "Baffle": [
  "Which off-axis sources are blocked?",
  13,
  19
 ],
 "Mirror": [
  "How does surface shape affect the reflected wave?",
  13,
  19
 ],
 "Primary mirror": [
  "How much light can the telescope collect?",
  13,
  19
 ],
 "Relay optics": [
  "Where is the intermediate image formed?",
  13,
  19
 ],
 "Lens": [
  "How does curvature affect focus?",
  13,
  19
 ],
 "Alignment": [
  "How does a small tilt shift the image?",
  13,
  19
 ],
 "Boresight": [
  "How does the sightline relate to spacecraft axes?",
  13,
  19
 ],
 "Focus": [
  "How narrow is the image of a point source?",
  13,
  19,
  13
 ],
 "Focal length": [
  "How does the image scale change with focal length?",
  13,
  19
 ],
 "Optical filter": [
  "Which wavelengths reach the sensor?",
  13,
  19
 ],
 "Bandpass filter": [
  "How sharply are adjacent bands rejected?",
  13,
  19
 ],
 "Focal plane": [
  "Where must the detector sit for a sharp image?",
  13,
  19
 ],
 "Focal plane array": [
  "How does detector spacing affect sampling?",
  13,
  19
 ],
 "Field of view": [
  "How wide a scene fits in one exposure?",
  13,
  19,
  13
 ],
 "Wavelength": [
  "Which features vary across the spectrum?",
  13,
  19,
  13
 ],
 "Diffraction": [
  "What detail can the aperture resolve at this wavelength?",
  13,
  19,
  13
 ],
 "Reflection": [
  "How does incidence angle determine the outgoing ray?",
  13,
  19,
  19
 ],
 "Refraction": [
  "How much does the ray turn between materials?",
  13,
  19,
  19
 ],
 "Sensor": [
  "Which physical quantity changes the output?",
  12,
  13,
  12
 ],
 "Environmental sensor": [
  "How does the local environment affect readings?",
  12,
  13
 ],
 "Remote sensing": [
  "What property of the scene can be inferred?",
  12,
  13,
  12
 ],
 "Detector": [
  "What is the weakest detectable input?",
  12,
  13,
  12
 ],
 "Pixel": [
  "What ground area contributes to one sample?",
  12,
  13,
  12
 ],
 "Scanning": [
  "How are successive lines registered?",
  12,
  13,
  12
 ],
 "Swath": [
  "How wide a strip is covered per pass?",
  12,
  13,
  12
 ],
 "Calibration": [
  "How do readings compare with a known reference?",
  12,
  13,
  12
 ],
 "Calibration target": [
  "How stable is the reference over time?",
  12,
  13
 ],
 "Bad pixel": [
  "How is a faulty reading distinguished from a real feature?",
  12,
  13
 ],
 "Bad pixel map": [
  "When was the list of defective locations updated?",
  12,
  13
 ],
 "Spectrometer": [
  "How finely can adjacent wavelengths be separated?",
  12,
  13,
  12
 ],
 "Spectrum": [
  "Where are the peaks and absorption bands?",
  12,
  13,
  12
 ],
 "Radiometer": [
  "How is incoming energy converted to a calibrated value?",
  12,
  13,
  12
 ],
 "Camera": [
  "How does exposure affect motion blur?",
  12,
  13,
  13
 ],
 "Sounder": [
  "How do different channels probe different altitudes?",
  12,
  13
 ],
 "Light detection and ranging": [
  "How is round-trip travel time converted to distance?",
  12,
  13
 ],
 "Time of flight": [
  "Does the measured interval include the return path?",
  12,
  13
 ],
 "Spatial resolution": [
  "Can the riverbank be separated from the footpath?",
  12,
  13,
  12
 ],
 "Spectral resolution": [
  "Can the instrument distinguish nearby absorption features?",
  12,
  13
 ],
 "Ground sample distance": [
  "How far apart are neighboring pixel centers on Earth?",
  12,
  13
 ],
 "Infrared": [
  "Which wavelengths reveal heat emitted by the scene?",
  12,
  13,
  12
 ],
 "Multispectral imaging": [
  "Which bands distinguish vegetation from water?",
  12,
  13
 ],
 "Hyperspectral imaging": [
  "How do neighboring bands reveal material signatures?",
  12,
  13
 ],
 "Active sensing": [
  "How much transmitted energy returns to the sensor?",
  12,
  13,
  13
 ],
 "Passive sensing": [
  "What illumination or natural emission is available?",
  12,
  13,
  13
 ],
 "Measurement uncertainty": [
  "Which sources of variation dominate the reported result?",
  16,
  12
 ]
}
const otherNames={'Star tracker':'Stellar attitude sensor','Satellite bus':'Spacecraft bus · Satellite platform',Command:'Telecommand',Inclination:'Orbital inclination',Compression:'Data compression','Optical communication':'Laser communications','Safe mode':'Spacecraft safe mode',Traceability:'Requirements traceability',Margin:'Design margin',Gain:'Antenna gain','Delta-v':'Delta v · Change in velocity',Satellite:'Natural satellite · Artificial satellite','Light detection and ranging':'Laser ranging'}
