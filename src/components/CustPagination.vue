<template>
  <div
    v-if="
      props.pagination.pageInfo &&
      props.pagination.pageInfo.totalResults &&
      props.pagination.pageInfo.totalResults > 0
    "
    class="row justify-center full-width"
  >
    <!-- :max="pagination.totalPage" -->
    <!-- ellipses  input :max-pages="maxPages active-design="push"
      active-color="orange""-->
    <q-pagination
      class="q-pa-none text-no-wrap"
      push
      input
      color="primary"
      v-model="model"
      :max="alexMaxPag"
      direction-links
      :boundary-numbers="true"
      :boundary-links="false"
      @update:model-value="onChangePage(model)"
    />
    <!-- {{ 'pagination=' + JSON.stringify(pagination) }}
    {{ 'model=' + model }} -->
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import type { Pagination } from 'src/types/pagination';
const props = defineProps({
  pagination: {
    type: Object as () => Pagination,
    required: true,
  },
});
const model = ref(props.pagination.pageCurrent);
console.log('pagination=', props.pagination);
const maxPages = ref(
  (props.pagination.pageInfo?.totalResults ?? 10) /
    (props.pagination.pageInfo?.resultsPerPage ?? 1),
);

const emit = defineEmits(['onChangePage']);
let prevModelValue = model.value;

const onChangePage = (val: number) => {
  console.log('onChangePage  prevModelValue=', prevModelValue, ', val=', val);
  const nextToken =
    prevModelValue < val ? props.pagination.nextPageToken : props.pagination.prevPageToken;

  if (prevModelValue < val) console.log('NEXT nextToken =', props.pagination.nextPageToken);
  else console.log('PREV nextToken =', props.pagination.prevPageToken);

  prevModelValue = val;
  emit('onChangePage', val, nextToken);
};
const alexMaxPag = computed(() => {
  return (
    (props.pagination.pageInfo?.totalResults ?? 10) /
    (props.pagination.pageInfo?.resultsPerPage ?? 1)
  );
});
onMounted(() => {
  console.log('onMounted');
  maxPages.value =
    (props.pagination.pageInfo?.totalResults ?? 10) /
    (props.pagination.pageInfo?.resultsPerPage ?? 1);

  model.value = props.pagination.pageCurrent + 1;
  //maxPages.value = 100;
});
//const emit = defineEmits(['changePageLimit', 'onChangePage']);
</script>
