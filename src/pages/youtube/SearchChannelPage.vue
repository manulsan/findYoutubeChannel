<!-- https://developers.google.com/youtube/v3/docs?apix=true&hl=ko -->
<!-- api key = AIzaSyDUqXWWcoM8wx248HJoXowVhZ4ZtLA-exI -->
<template>
  <q-page class="q-pa-none">
    <q-linear-progress v-if="loading" indeterminate />

    <div class="row full-width q-px-sm q-pt-sm" bordered>
      <div class="col-6">
        <q-input
          v-model="searchKey"
          dense
          filled
          :label="$t('Search Keys')"
          style="background-color: #fefefe"
        />
      </div>

      <div class="col-2 flex justify-center items-center">
        <q-btn
          icon="search"
          @click="onSearch()"
          :disable="!checkInputsValid()"
          :label="$t('Search')"
          color="primary"
        >
          <q-tooltip>{{ t('Search') }} </q-tooltip>
        </q-btn>
      </div>
      <div class="col-1 flex justify-center items-center q-pt-xs">
        <CustPagination
          :pagination="pagination"
          @onChangePage="(pageNo, token: any) => onSearch(pageNo, token)"
        />
      </div>
    </div>
    <q-separator color="orange" inset class="q-mt-sm" />
    <q-scroll-area style="height: calc(100vh - 50px - 50px)">
      <q-table
        v-if="
          searchChannelResult && searchChannelResult.items && searchChannelResult.items.length > 0
        "
        flat
        square
        dense
        hide-no-data
        hide-pagination
        virtual-scroll
        :rows-per-page-options="[0]"
        separator="horizontal"
        class="sticky-column-table sticky-header-table q-px-sm cursor-pointer"
        :columns="columns"
        :rows="searchChannelResult.items"
      >
        <!-- @row-click="(evt, row) => onRowClick(row.channelId)" -->
        <!-- :table-row-class-fn="rowClassFn" -->
        <template v-slot:body="props">
          <q-tr
            :props="props"
            class="cursor-pointer"
            @click="
              {
                props.expand = !props.expand;
                onExpandRow(props.row, props.expand);
              }
            "
          >
            <!-- @click="props.expand = !props.expand" -->
            <q-td v-for="col in props.cols" :key="col.name" :props="props">
              <div v-if="col.name === 'menu'" style="width: 20px">
                <q-btn
                  dense
                  flat
                  round
                  color="grey-7"
                  size="sm"
                  @click.stop="copyToClipboard(props.row)"
                  icon="content_cut"
                />
              </div>
              <div v-else class="text-elli">{{ getShortText(col.value) }}</div>
            </q-td>
            <!-- <q-tooltip anchor="top middle" self="bottom middle" :offset="[10, 10]"> -->
            <!-- <div>{{ t('Channel') }}: {{ props.row.snippet.channelTitle }}</div>
              <div v-if="props.row.snippet.liveBroadcastContent !== 'none'">
                {{ t('Live Content') }}: {{ props.row.snippet.liveBroadcastContent || 'none' }}
              </div>
              <div>{{ t('Language') }}: {{ t(props.row.snippet.defaultLanguage) }}</div>
              <div>{{ t('Audio') }}: {{ t(props.row.snippet.defaultAudioLanguage) }}</div>
              <div>{{ t('Category') }}: {{ props.row.snippet.categoryId || '.' }}</div>
              <div v-if="props.row.snippet.tags">
                {{ t('Tag') }}: {{ props.row.snippet.tags?.join(', ') || '' }}
              </div> -->
            <!-- </q-tooltip> -->
          </q-tr>

          <q-tr v-show="props.expand" :props="props">
            <q-td colspan="100%" class="text-left detail-row">
              <div class="row">
                <div
                  class="q-pa-xs col-3 q-pl-none q-gutter-x-sm justify-center"
                  style="width: 260px"
                >
                  <!-- <q-img
                    :src="props.row.snippet.thumbnails.default.url"
                    style="height: 90px; width: 120px"
                    contain
                    @click="onPlay(props.row.id)"
                  >
                    <q-tooltip> {{ t('Play Video') }} </q-tooltip>
                  </q-img> -->
                  <q-img
                    :src="props.row.snippet.thumbnails.default.url"
                    contain
                    style="height: 90px; width: 120px"
                    @click="onGoChannel(props.row.snippet.channelId)"
                  >
                    <q-tooltip> {{ t('Play Channel') }} </q-tooltip>
                  </q-img>
                </div>
                <div class="q-pa-none col-8">
                  <q-list dense class="q-pa-none" style="min-height: 20px; width: 100%">
                    <q-item class="q-pa-none" :style="getMyItemStyle()">
                      <q-item-section>
                        <q-item-label>
                          {{ t('videoTitle') }}: {{ props.row.snippet.title }}</q-item-label
                        >
                      </q-item-section>
                    </q-item>

                    <q-item class="q-pa-none" :style="getMyItemStyle()">
                      <q-item-section>
                        <q-item-label>
                          {{ t('Channel') }}: {{ props.row.snippet.channelTitle }}</q-item-label
                        >
                      </q-item-section>
                    </q-item>
                    <q-item v-if="props.row.snippet.liveBroadcastContent !== 'none'">
                      <q-item-section dense>
                        <q-item-label>
                          {{ t('Live Content') }}:
                          {{ props.row.snippet.liveBroadcastContent || 'none' }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none" :style="getMyItemStyle()">
                      <q-item-section dense>
                        <q-item-label
                          >{{ t('Language') }}:
                          {{ t(props.row.snippet.defaultLanguage ?? 'en') }}</q-item-label
                        >
                      </q-item-section>
                    </q-item>
                    <q-item class="q-pa-none" :style="getMyItemStyle()">
                      <q-item-section>
                        <q-item-label
                          >{{ t('Audio') }}:
                          {{ t(props.row.snippet.defaultAudioLanguage ?? 'en') }}</q-item-label
                        >
                      </q-item-section>
                    </q-item>
                    <!-- <q-item class="q-pa-none" :style="getMyItemStyle()">
                      <q-item-section>
                        <q-item-label
                          >{{ t('Category') }}:
                          {{ props.row.snippet.categoryId || '.' }}</q-item-label
                        >
                      </q-item-section>
                    </q-item> -->
                    <q-item
                      v-if="props.row.snippet.tags"
                      class="q-pa-none"
                      :style="getMyItemStyle()"
                    >
                      <q-item-section>
                        <q-item-label
                          >{{ t('Tag') }}:
                          {{ props.row.snippet.tags?.join(', ') || '' }}</q-item-label
                        >
                      </q-item-section>
                    </q-item>
                  </q-list>
                </div>
              </div>
            </q-td>
          </q-tr>
        </template>
        <!-- <template v-slot:body-cell-title_no_change="props">
          <q-td :props="props" class="ellipsis-cell">{{ props.value }}</q-td>
        
        </template> -->
        <template v-slot:body-cell-menu="props">
          <q-td :props="props">
            <!-- <q-btn size="xs" round color="red-4" icon="play_arrow" @click="onPlay(props.row.id)"> -->
            <q-btn
              size="xs"
              round
              color="grey-7"
              class="text-grey-7"
              icon="content_cut"
              @click="onPlay(props.row.id)"
            >
              <q-tooltip>{{ $t('Play Video') }}</q-tooltip>
            </q-btn>
          </q-td>
        </template>
      </q-table>

      <!-- <div style="height: 90px" /> -->
    </q-scroll-area>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeMount } from 'vue';
import { useI18n } from 'vue-i18n';
import { apiYoutube } from 'src/boot/axios';
import type { QTableColumn } from 'quasar';
import type { Pagination } from 'src/types/pagination';
//import type { SelectItem } from 'src/types/common';
//import type { SearchChannelResult, SearchVideoResult, SearchVideoItem } from 'src/types/video-type';
//import type { FoundVideoResult, VideoItem } from 'src/types/video-type';
import type { SearchChannelResult, SearchChannelItem } from 'src/types/video-type';
import { SearchChannelResultSample } from 'src/types/video-type';

import CustPagination from 'components/CustPagination.vue';
import { useUserSettingStore } from 'src/stores/user-setting'; //import { useScreenUtil } from 'src/composables/useScreenUtil';
import { useRouter } from 'vue-router';
const router = useRouter();
const loading = ref(false);
const { t } = useI18n();
const userSettingStore = useUserSettingStore(); //const { isMobile } = useScreenUtil();console.log('isMobile=', isMobile.value);

const searchKey = ref('사연 한조각');
const pagination = ref({} as Pagination);
const searchChannelResult = ref<SearchChannelResult>({} as SearchChannelResult); //SearchVideoResult
searchChannelResult.value = SearchChannelResultSample;

//const publishedDateFilter = ref(<SelectItem>{ value: 'any', label: t('Any Date') });

const columns = computed(() => {
  const cols: QTableColumn<SearchChannelItem>[] = [];

  cols.push({
    name: 'titlex',
    label: t('title'),
    field: (row) => row.snippet.title,
    align: 'left',
    sortable: true,
  });

  cols.push({
    name: 'channelTitle',
    label: t('channelTitle'),
    field: (row) => row.snippet.channelTitle,
    align: 'left',
    sortable: true,
  });

  cols.push({
    name: 'publishedAt',
    label: t('publishedAt'),
    field: (row) => {
      const date = new Date(row.snippet.publishedAt);
      // 한국 시간으로 변환하여 출력
      const koreanFormat = date.toLocaleString('ko-KR', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      });
      return koreanFormat;
    },
    align: 'left',
    sortable: true,
  });

  cols.push({
    name: 'description',
    label: t('Description'),
    field: (row) => row.snippet.description,
    align: 'left',
    sortable: true,
  });

  // cols.push({
  //   name: 'publishTime',
  //   label: t('publishTime'),
  //   field: (row) => row.snippet.publishTime,
  //   align: 'left',
  //   sortable: true,
  // });

  return cols;
});

const checkInputsValid = () => true;
// const getPublishAfter = (filteredDays: string | undefined) => {
//   if (!filteredDays || isNaN(parseInt(filteredDays, 10))) {
//     console.error('Invalid filteredDays value:', filteredDays);
//     return undefined;
//   }
//   const date = new Date();
//   if (filteredDays === 'any') return undefined;
//   date.setDate(date.getDate() - parseInt(filteredDays, 10));
//   return date.toISOString();
// };

//const onSearch = async () => {
const onSearch = async (pageNo = 1, pageToken = undefined) => {
  try {
    pagination.value.pageCurrent = pageNo;
    console.log('onSearch pageNo =', pageNo, '  page=', pageToken);
    loading.value = true;
    let newPath = '';
    if (import.meta.env.DEV) newPath = '/search';
    else if (import.meta.env.PROD) newPath = '/toutube-search';

    searchChannelResult.value = {} as SearchChannelResult; //foundVideoResult.value = {} as FoundVideoResult;
    const resp = await apiYoutube.get(newPath, {
      params: {
        key: import.meta.env.VITE_YOUTUBE_API_KEY,
        part: 'snippet', //반드시 포함해야 하는 파라미터로, API 응답에 포함될 리소스 속성을 쉼표로 구분하여 지정합니다. 보통 snippet을 사용하며, 필수입니다.
        /****************** 선택적 필터 파라미터 ******************/
        q: searchKey.value, // 검색어. OR (파이프 |) 또는 NOT (-) 연산자를 일부 지원합니다.
        maxResults: 50, //반환할 최대 항목 수 (0~50, 기본 5).
        pageToken: pageToken, // (string):페이지네이션을 위한 토큰 (nextPageToken, prevPageToken과 연계).
        type: 'channel', // (string):검색 대상 리소스 유형. 기본은 video,channel,playlist. (예: video).
      },
    });

    searchChannelResult.value = resp.data as SearchChannelResult;
    searchChannelResult.value = SearchChannelResultSample;

    console.log(' searchChannelResult=', searchChannelResult.value);

    pagination.value.pageInfo = searchChannelResult.value.pageInfo;
    pagination.value.pageCurrent = pageNo;
    pagination.value.nextPageToken = searchChannelResult.value.nextPageToken;
    pagination.value.prevPageToken = searchChannelResult.value.prevPageToken;

    loading.value = false;
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};
const copyToClipboard = async (video: SearchChannelItem) => {
  await navigator.clipboard.writeText(JSON.stringify(video));
  alert(t('Copied to clipboard'));
};
const getMyItemStyle = () => {
  return 'min-height: 20px; height: 20px; width: 100%';
};

/*******  38949c03-084b-4ea6-88c7-0236eabe0bcd  *******/
//const onRowClick = (row: VideoResult) => {
//const onRowClick = (id: string) => {
const onPlay = (id: string) => {
  const url = `https://www.youtube.com/watch?v=${id}`;
  window.open(url, '_blank');
};
const onGoChannel = (id: string) => {
  const url = `https://www.youtube.com/channel/${id}`;
  window.open(url, '_blank');
};

//const onExpandRow = async (row: SearchChannelItem, showInfo: boolean) => {
const onExpandRow = (row: SearchChannelItem, showInfo: boolean) => {
  if (showInfo === false) return;
  // const resp = await apiYoutube.get('/channels', {
  //   params: {
  //     key: import.meta.env.VITE_YOUTUBE_API_KEY,
  //     part: 'snippet',
  //     id: row.snippet.channelId,
  //   },
  // });
  // console.log('resp.data.items=', resp.data.items);
  console.log('onExpandRow');
  //row.channelThumbnailUrl = resp.data.items[0].snippet.thumbnails.default.url;
};

const getShortText = (val: string | number) => {
  //console.log('typeof val=', typeof val);
  if (typeof val === 'string' && val.length > 60) {
    //console.log(' val=', val);
    let newVal = val.slice(1, 60);
    newVal += '...';
    return newVal;
  } else return val;
};
onBeforeMount(() => {
  console.log('onBeforeMount');
  console.log('searchVideoResult.value.pageInfo=', searchChannelResult.value.pageInfo);
  pagination.value.pageInfo = searchChannelResult.value.pageInfo;
  pagination.value.pageCurrent = 0;
  pagination.value.nextPageToken = searchChannelResult.value.nextPageToken;
  pagination.value.prevPageToken = searchChannelResult.value.prevPageToken;

  console.log('pagination.value=', pagination.value);
});

onMounted(async () => {
  //----------------------------------------------------------------------------
  // if User Information is not set, redirect to user page
  if (userSettingStore.id.length <= 0 || userSettingStore.secret.length <= 0) {
    alert(t('User Information is not set'));
    await router.push({ path: '/user', query: { tab: 'user_setting' } });
  }
  if (userSettingStore.stores.length <= 0) {
    alert(t('User Store is not set'));
    await router.push({ path: '/user', query: { tab: 'store_setting' } });
  }
  //onSearch();
});
</script>
<style lang="scss" scoped>
.ellipsis-cell {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 300px; /* 원하는 최대 너비 설정 */
}
</style>
