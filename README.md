# AJ Builds Drone

**Custom UAV Systems, Flight Software & Simulation Engineering — Austin, TX**  
Live site: [https://aj-builds-drone.github.io](https://aj-builds-drone.github.io)

Engineering portfolio and technical case studies for **Ajaya Dahal** (Sr. FPGA Systems Engineer & FAA Part 107 Certified Remote Pilot), covering:

- **Paid UAV Design Reviews:** Payload sizing, propulsion margin analysis, sensor placement, and risk reduction (e.g., UAV-IQ / UCLA high-tunnel biocontrol platform study).
- **Custom Airframes & VTOL R&D:** Parametric Python CAD (`build123d` / `manifold3d`), automated structural/print verification gates, LW-PLA & PETG fabrication, and static thrust testing.
- **Autonomy, PX4 & Digital Twins:** PX4 / ArduPilot integration, Gazebo Harmonic software-in-the-loop (SITL) flight validation, and ROS 2 + depth-vision perception pipelines.
- **Embedded Avionics & FPGA:** Custom STM32 / KiCad flight electronics, SystemVerilog RTL, and Zynq UltraScale+ embedded Linux integration.

## Development

```bash
npm ci
npm run dev      # Local dev server at http://localhost:3000
npm run build    # Static export to ./out (runs asset hygiene gates)
npm run lint     # ESLint checks
npm test         # Playwright HTML5, CSS, navigation & axe-core WCAG suite
```
