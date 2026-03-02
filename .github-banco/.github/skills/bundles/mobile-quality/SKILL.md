---
name: mobile-quality
description: Bundle especializado para desarrollo móvil con calidad. Incluye skills para Flutter, React Native, iOS nativo, Android nativo y patrones de calidad mobile.
version: 1.0.0
category: bundle
extends: bundles/core-foundation
includes:
  # Core Foundation (heredado)
  - bundles/core-foundation
  
  # Frontend Quality (heredado)
  - bundles/frontend-quality
  
  # Mobile Cross-Platform Skills
  - mobile/flutter-patterns
  - mobile/react-native-patterns
  
  # Mobile Native Skills
  - mobile/native-android
  - mobile/native-ios
  
  # Mobile Advanced Features
  - mobile/offline-first
  - mobile/biometric-auth
  
  # Mobile-specific Skills
  - frontend/component-patterns
  - frontend/state-management
  - frontend/performance-optimization
  - frontend/accessibility
  
  # Testing Skills
  - testing/test-strategy
  - testing/unit-testing
  - testing/integration-testing
  - testing/e2e-testing
  - testing/test-automation
  
  # QA Skills
  - qa/test-strategy
  - qa/functional-testing

triggers:
  - mobile
  - flutter
  - react native
  - ios
  - android
  - app móvil
  - desarrollo mobile
  - testing mobile
---

# 📱 Mobile Quality Bundle

## Descripción

Bundle especializado para **desarrollo de aplicaciones móviles** con enfoque en calidad. Proporciona patrones, estrategias de testing y mejores prácticas para desarrollo cross-platform y nativo.

## Jerarquía de Herencia

```
┌─────────────────────────────────────────────────────────────────────┐
│                       mobile-quality                                 │
│                    (Mobile Development Bundle)                       │
├─────────────────────────────────────────────────────────────────────┤
│  Extends: core-foundation + frontend-quality                         │
├─────────────────────────────────────────────────────────────────────┤
│  Includes:                                                           │
│  ├── Flutter patterns                                                │
│  ├── React Native patterns                                          │
│  ├── iOS native development                                         │
│  ├── Android native development                                     │
│  ├── Offline-first patterns                                         │
│  ├── Biometric authentication                                       │
│  └── Mobile testing strategies                                      │
└─────────────────────────────────────────────────────────────────────┘
```

## Skills Incluidos

### Base (Heredados)
| Skill | Source |
|-------|--------|
| `universal-principles` | core-foundation |
| `anti-hallucination` | core-foundation |
| `tool-optimization` | core-foundation |
| `component-patterns` | frontend-quality |
| `state-management` | frontend-quality |

### Mobile-Specific Patterns

| Pattern | Plataforma | Uso |
|---------|------------|-----|
| **Flutter Patterns** | Cross-platform | Widget composition, BLoC, Provider, Riverpod |
| **React Native Patterns** | Cross-platform | Hooks, Navigation, Native modules |
| **iOS Native** | iOS | SwiftUI, UIKit, Combine |
| **Android Native** | Android | Jetpack Compose, MVVM, Coroutines |

### Offline-First Architecture
```yaml
offline_patterns:
  data_sync:
    - local_first_storage
    - conflict_resolution
    - background_sync
  caching:
    - sqlite_caching
    - realm_database
    - hive_storage
  network:
    - retry_policies
    - exponential_backoff
    - queue_management
```

### Secure Storage & Authentication
```yaml
security_patterns:
  secure_storage:
    - keychain_ios
    - keystore_android
    - encrypted_shared_preferences
  biometric_auth:
    - face_id
    - touch_id
    - fingerprint_android
  session_management:
    - token_refresh
    - secure_logout
    - session_timeout
```

## Testing Strategy for Mobile

### Unit Testing
```dart
// Flutter example
testWidgets('Login button triggers authentication', (tester) async {
  await tester.pumpWidget(LoginScreen());
  await tester.tap(find.byType(ElevatedButton));
  await tester.pump();
  expect(find.text('Authenticating...'), findsOneWidget);
});
```

### Integration Testing
```yaml
integration_tests:
  - user_flows
  - api_integration
  - database_operations
  - push_notifications
```

### E2E Testing
```yaml
e2e_frameworks:
  flutter:
    - integration_test
    - patrol
  react_native:
    - detox
    - appium
  native:
    - xctest_ui (iOS)
    - espresso (Android)
```

## Performance Patterns

```yaml
mobile_performance:
  rendering:
    - widget_rebuild_optimization
    - list_virtualization
    - image_caching
  memory:
    - dispose_pattern
    - weak_references
    - leak_detection
  battery:
    - background_task_optimization
    - location_batch_updates
    - network_request_batching
```

## Uso en Agentes

```yaml
# En Agent_Desarrollador_Mobile.agent.md
skills:
  bundles:
    - bundles/mobile-quality
    - bundles/development-core
```

## Plataformas Soportadas

| Plataforma | Framework | Versión Mínima |
|------------|-----------|----------------|
| iOS | Swift/SwiftUI | iOS 14+ |
| Android | Kotlin/Compose | Android 8+ (API 26) |
| Cross-platform | Flutter | 3.x |
| Cross-platform | React Native | 0.70+ |
