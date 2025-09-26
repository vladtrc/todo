# Vue Quick Reference

## Component Props & Events
- `defineProps<{ items: string[] }>()` - define reactive props
- `defineEmits<{ (e: 'click'): void }>()` - define emitted events
- `const props = defineProps()` - access props in template

## Directives
- `v-for="item in items"` - list rendering
- `v-if="condition"` - conditional rendering
- `v-model="value"` - two-way binding

## Event Handling
- `@click="handler"` - click event

## Template Refs
- `ref` - template reference attribute
