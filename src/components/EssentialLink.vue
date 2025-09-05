<template>
  <q-item
    :clickable="true"
    v-ripple
    style="height: 48px; min-height: 48px"
    bordered
    class="q-px-xs bg-blue-1 text-grey-9"
    @click="$emit('onParentClick', props)"
  >
    <q-item-section side>
      <q-icon :name="props.icon" :color="props.name.includes('YouTube') ? 'red-8' : 'green-8'" />
    </q-item-section>
    <q-item-section side>
      <q-item-label class="text-bold">{{ $t(props.name) }}</q-item-label>
    </q-item-section>
  </q-item>

  <q-item
    v-show="props.showChild"
    v-for="(m, i) in props.items"
    :key="i"
    :clickable="true"
    v-ripple
    :to="m.to"
    style="height: 48px; min-height: 48px"
    class="q-pt-none"
  >
    <q-item-section side class="q-pt-none">
      <q-icon :name="m.icon" :color="props.name.includes('YouTube') ? 'red-8' : 'green-8'" />
    </q-item-section>
    <q-item-section class="q-pt-none">
      <q-item-label> {{ $t(m.title ?? 'x') }} </q-item-label>
      <q-item-label caption>{{ $t(m.caption ?? '111') }}</q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup lang="ts">
export interface EssentialLinkProps {
  title?: string;
  caption?: string;
  link?: string;
  to?: string;
  icon?: string;
  seperator?: boolean;
}
export interface LeftMenuProp {
  name?: string;
  icon?: string;
  showChild: boolean;
  items?: EssentialLinkProps[];
}
const props = withDefaults(defineProps<LeftMenuProp>(), {
  name: '',
  items: () => [],
});
</script>
