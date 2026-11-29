---
format: notes-v1
title: "Hyperion and the engineering limits of a 5 GW AI campus"
source_title: "What Will It Take to Build the World’s Largest Data Center?"
source_url: "https://spectrum.ieee.org/5gw-data-center"
source_language: en
entry_language: en
published: "2026-03-24"
read_date: "2026-11-29"
authors: ["Matthew S. Smith"]
topics: ["AI Infrastructure", "AI Hardware", "Distributed Systems"]
tags: ["data-centers", "hyperion", "liquid-cooling", "optical-networking"]
source_access: full
---

# Reading guide

Smith uses Meta’s Hyperion project to show how rack density and campus scale force building design, electric supply, heat rejection, and networking to be planned together. Start with the rack section to see what a known hardware platform demands, then read the power section for the distinction between the first build-out and the campus target. Read cooling and networking together to see what changes when a cluster spans buildings. The reporting is most concrete about existing rack specifications and the initial utility agreement. GPU counts, annual emissions, and the performance of a campus-wide training job depend on hardware, operating assumptions, and fabric details that the article cannot establish. How much of the campus could one synchronous training job use efficiently during a degraded network condition?

## Campus power gives a conditional rack count

<!-- x-read-anchor {"heading":"GPUs","passage":"over 41,000 rack-scale systems"} -->

Dividing 5 GW by 120 kW gives about 41,700 racks under the assumption that the entire budget is available at the rack input. If the figure is measured at the facility boundary, divide by power usage effectiveness to account for facility overhead before doing that conversion. The result is a sizing exercise for a particular rack generation. Also keep the memory figures distinct: NVIDIA lists 13.4 TB of GPU HBM3E and 17 TB of CPU LPDDR5X per NVL72. The host memory has a different bandwidth and placement cost for training. [NVIDIA GB200 NVL72 specifications](https://www.nvidia.com/en-us/data-center/gb200-nvl72/)

## The gas estimate covers an earlier supply plan

<!-- x-read-anchor {"heading":"Data Centers Often Go BYOP (bring your own power)","passage":"combined 2.26 GW"} -->

The article’s emissions range describes the three plants in Entergy’s initial agreement. At nameplate output for an entire year, those plants would generate about 19.8 TWh. Actual generation depends on dispatch and availability, and converting it into lifecycle emissions also requires an emissions intensity that accounts for upstream fuel. Meta’s July 2026 expansion announcement describes a later supply agreement covering gas generation, batteries, nuclear uprates, and purchased power, so the article’s original estimate covers only one piece of the expanded project. [Entergy’s initial agreement](https://www.entergy.com/news/entergy-louisiana-receives-lpsc-approval-for-major-infrastructure-investments-to-support-metas-data-center-and-improve-reliability), [Meta’s expansion announcement](https://about.fb.com/news/2026/07/teachers-local-businesses-win-as-meta-expands-louisiana-data-center/)

## A cold plate moves the heat into another system

<!-- x-read-anchor {"heading":"Cooling, and Connecting, at Scale","passage":"coolant distribution unit"} -->

A coolant distribution unit pumps and conditions the rack-side coolant and can isolate that loop from facility water via a heat exchanger. At 120 kW per rack, 1,000 fully loaded racks consume about 120 MW that ultimately leaves as heat. The fraction carried by liquid sets the load on the facility loop, and its supply temperature constrains when dry heat rejection is practical. Redundancy has to cover shared pumps, power feeds, and headers because one facility fault can affect many racks.

## Optical line rate is only one input to collective performance

<!-- x-read-anchor {"heading":"Cooling, and Connecting, at Scale","passage":"WaveLogic 6"} -->

Ciena specifies up to 1.6 terabits/s per wavelength for WaveLogic 6 Extreme, equivalent to 200 GB/s before accounting for overhead. The article gives the unit as terabytes/s, an eightfold difference. The nominal line rate still leaves open the delivered interbuilding bisection bandwidth, the route latency, and the slowest-rank behavior during a collective. For training, place frequent tensor-parallel collectives inside the tightest fabric and evaluate the remaining cross-building traffic against the actual cut, including a link failure. [Ciena’s WaveLogic 6 Extreme specifications](https://www.ciena.com/products/wavelogic/wavelogic-6/wavelogic-6-extreme), [NVIDIA’s scale-across networking design](https://developer.nvidia.com/blog/how-to-connect-distributed-data-centers-into-large-ai-factories-with-scale-across-networking/)
