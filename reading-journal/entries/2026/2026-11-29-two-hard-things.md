---
format: notes-v1
title: "Two Hard Things"
source_title: "Two Hard Things"
source_url: "https://www.martinfowler.com/bliki/TwoHardThings.html"
source_language: en
entry_language: en
published: "2009-07-14"
read_date: "2026-11-29"
authors: ["Martin Fowler"]
topics: ["Software Engineering", "Distributed Systems"]
tags: ["cache-invalidation", "api-design", "message-delivery"]
source_access: full
---

# Reading guide

Start with the saying Fowler attributes to Phil Karlton, then read the distributed-systems riff as a demonstration. The joke breaks its own delivery guarantees. The two original examples also share a design problem. A cache key encodes which requests can reuse a result, and an API name encodes which distinction callers should rely on. Both choices become harder to revise once other components depend on them. The revisions trace how Fowler collected the variants, and Bray's dated post establishes that the saying was circulating by 2005. What hidden assumption in a cache key would become obvious if you had to name the exact equivalence it represents?

## Put the validity rule into the identity

<!-- x-read-anchor {"heading":"","passage":"cache invalidation and naming things"} -->

A cache for preprocessed training examples can key entries by the input digest and preprocessing version. A version bump then makes old results unreachable to current readers even if their files remain on disk. This depends on the version capturing every configuration or dependency change that can affect the output. Physical eviction can proceed on its own schedule.

## Scope delivery guarantees to the observable effect

<!-- x-read-anchor {"heading":"","passage":"Guaranteed order of messages"} -->

The duplicated item and inverted numbering show two separate failures. A consumer can reject duplicate event IDs and still apply distinct events out of order. If the operation updates a balance, for example, deduplication only protects the balance if recording the event ID and applying the update commit atomically. Ordering requires its own scope, such as the sequence per account.

## Separate the attestation from the origin

<!-- x-read-anchor {"heading":"","passage":"The first place anyone found it"} -->

Bray's December 2005 entry attributes the saying to Karlton and describes it as something he had quoted before. It is a dated attestation of the attribution. The page does not establish when or where Karlton first said it. [Tim Bray's 2005 post](https://www.tbray.org/ongoing/When/200x/2005/12/23/UPI)
