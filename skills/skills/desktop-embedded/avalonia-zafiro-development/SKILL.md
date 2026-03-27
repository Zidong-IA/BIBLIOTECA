---
name: avalonia-zafiro-development
description: "Creates cross-platform desktop applications using Avalonia UI and the Zafiro toolkit with functional-reactive MVVM patterns, DynamicData pipelines, and Result-based error handling. Use when building Avalonia apps, implementing Zafiro controls, working with .axaml files, or developing cross-platform desktop UIs with .NET."
risk: unknown
source: community
date_added: "2026-02-27"
---

# Avalonia Zafiro Development

Defines mandatory conventions and behavioral rules for developing cross-platform desktop applications with Avalonia UI and the Zafiro toolkit. Prioritizes maintainability, correctness, and a functional-reactive approach.

## When to Use

Use when the user asks to:
- Build a cross-platform desktop application with Avalonia UI
- Implement UI components using the Zafiro toolkit
- Work with .axaml files, DynamicData, or ReactiveUI
- Apply MVVM patterns in a .NET desktop context
- Create Avalonia controls, styles, or reactive pipelines

## Core Pillars

1. **Functional-Reactive MVVM** — Pure MVVM logic using DynamicData and ReactiveUI
2. **Safety & Predictability** — Explicit error handling with `Result` types; no exceptions for flow control
3. **Cross-Platform Excellence** — Strictly Avalonia-independent ViewModels; composition over inheritance
4. **Zafiro First** — Leverage existing Zafiro abstractions to avoid redundancy

## Workflow Before Writing Code

1. **Search the codebase** for similar implementations or existing Zafiro helpers
2. **Propose reusable extensions** if a helper is missing — never inline complex logic
3. **Use DynamicData operators** instead of plain Rx where applicable
4. **Verify naming standards** from [naming-standards.md](naming-standards.md) before committing

## Example: DynamicData Pipeline

```csharp
// Reactive collection with filtering and sorting
var items = new SourceList<ItemViewModel>();

items.Connect()
    .Filter(item => item.IsActive)
    .Sort(SortExpressionComparer<ItemViewModel>.Ascending(i => i.Name))
    .ObserveOn(RxApp.MainThreadScheduler)
    .Bind(out var visibleItems)
    .Subscribe();
```

## Example: Result-Based Error Handling

```csharp
// Use Result<T> instead of try/catch for expected failures
public Result<UserProfile> LoadProfile(string userId)
{
    if (string.IsNullOrEmpty(userId))
        return Result.Fail<UserProfile>("User ID is required");

    var profile = _repository.Find(userId);
    return profile is not null
        ? Result.Ok(profile)
        : Result.Fail<UserProfile>($"Profile not found: {userId}");
}
```

## Detailed Guides

- [Core Technical Skills & Architecture](core-technical-skills.md) — Fundamental skills and architectural principles
- [Naming & Coding Standards](naming-standards.md) — Rules for naming, fields, and error handling
- [Avalonia, Zafiro & Reactive Rules](avalonia-reactive-rules.md) — UI, Zafiro integration, and DynamicData guidelines
- [Zafiro Shortcuts](zafiro-shortcuts.md) — Concise mappings for common Rx/Zafiro operations
- [Common Patterns](patterns.md) — Advanced patterns like `RefreshableCollection` and Validation
