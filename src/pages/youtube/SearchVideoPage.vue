<!-- https://developers.google.com/youtube/v3/docs?apix=true&hl=ko -->
<!-- api key = AIzaSyDUqXWWcoM8wx248HJoXowVhZ4ZtLA-exI -->
<template>
  <q-page class="q-pa-none">
    <q-linear-progress v-if="loading" indeterminate />

    <div class="row full-width q-px-sm q-pt-sm" bordered>
      <div class="col-2">
        <q-input
          v-model="searchKey"
          dense
          filled
          :label="$t('Search Keys')"
          style="background-color: #fefefe"
        />
      </div>
      <div class="col-2 q-pl-sm">
        <q-select
          v-model="videoDuration"
          :options="videoDurationOptions"
          :label="$t('Video Duration')"
          input-debounce="0"
          style="background-color: #fefefe"
          class="q-pl-sm"
          dense
        />
      </div>
      <div class="col-2 q-pl-sm">
        <q-select
          v-model="publishedDateFilter"
          dense
          :options="publishedDateFilterOptions"
          :label="$t('Upload Date')"
          input-debounce="0"
          style="background-color: #fefefe"
          class="q-pl-sm"
        />
      </div>

      <div class="col-1 q-pl-sm">
        <q-select
          v-model="regionCode"
          :options="regionCodeOptions"
          dense
          :label="$t('Country')"
          input-debounce="0"
          style="background-color: #fefefe"
          class="q-pl-sm"
        />
      </div>

      <div class="col-1 q-pl-sm">
        <q-select
          v-model="relevanceLanguage"
          :options="relevanceLanguageOptions"
          dense
          :label="$t('Language')"
          input-debounce="0"
          style="background-color: #fefefe"
          class="q-pl-sm"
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
    <!------------------   mobile window => no code here ------------------>

    <q-separator color="orange" inset class="q-mt-sm" />
    <!-- <CustPagination :pagination="pagination" @onChangePage="(val: any) => onSearch(val)" /> -->

    <!-- <q-separator color="orange" inset class="q-mt-sm" /> -->

    <q-scroll-area style="height: calc(100vh - 50px - 50px)">
      <q-table
        v-if="foundVideoResult && foundVideoResult.items && foundVideoResult.items.length > 0"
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
        :rows="foundVideoResult.items"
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
              <!-- <div v-else-if="col.name === 'title_no_change'" class="ellipsis-cell"> -->
              <!-- <div v-else-if="col.name === 'title_no_change'">
                {{ getShortText(col.value) }}
              </div> -->
              <div v-else class="text-elli">{{ getShortText(col.value) }}</div>
            </q-td>
            <q-tooltip anchor="top middle" self="bottom middle" :offset="[10, 10]">
              <div>{{ t('Channel') }}: {{ props.row.snippet.channelTitle }}</div>
              <div v-if="props.row.snippet.liveBroadcastContent !== 'none'">
                {{ t('Live Content') }}: {{ props.row.snippet.liveBroadcastContent || 'none' }}
              </div>
              <div>{{ t('Language') }}: {{ t(props.row.snippet.defaultLanguage) }}</div>
              <div>{{ t('Audio') }}: {{ t(props.row.snippet.defaultAudioLanguage) }}</div>
              <div>{{ t('Category') }}: {{ props.row.snippet.categoryId || '.' }}</div>
              <div v-if="props.row.snippet.tags">
                {{ t('Tag') }}: {{ props.row.snippet.tags?.join(', ') || '' }}
              </div>
            </q-tooltip>
          </q-tr>

          <q-tr v-show="props.expand" :props="props">
            <q-td colspan="100%" class="text-left detail-row">
              <div class="row">
                <div
                  class="q-pa-xs col-3 q-pl-none q-gutter-x-sm justify-center"
                  style="width: 260px"
                >
                  <q-img
                    :src="props.row.snippet.thumbnails.default.url"
                    style="height: 90px; width: 120px"
                    contain
                    @click="onPlay(props.row.id)"
                  >
                    <q-tooltip> {{ t('Play Video') }} </q-tooltip>
                  </q-img>
                  <q-img
                    :src="props.row.channelThumbnailUrl"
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
import type { SelectItem } from 'src/types/common';
import type { SearchVideoResult, SearchVideoItem } from 'src/types/video-type';
import type { FoundVideoResult, VideoItem } from 'src/types/video-type';
import { SearchVideoResultSample, FoundVideoResultSample } from 'src/types/video-type';

import CustPagination from 'components/CustPagination.vue';
import { useUserSettingStore } from 'src/stores/user-setting';
//import { useScreenUtil } from 'src/composables/useScreenUtil';
import { useRouter } from 'vue-router';
const router = useRouter();

const loading = ref(false);
const { t } = useI18n();
const userSettingStore = useUserSettingStore(); //const { isMobile } = useScreenUtil();console.log('isMobile=', isMobile.value);

const searchKey = ref('한국 관광');
const pagination = ref({} as Pagination);
const searchVideoResult = ref<SearchVideoResult>({} as SearchVideoResult); //SearchVideoResult
searchVideoResult.value = SearchVideoResultSample;
const foundVideoResult = ref<FoundVideoResult>({} as FoundVideoResult);
foundVideoResult.value = FoundVideoResultSample;

const videoDurationOptions = computed(() => {
  return [
    { value: 'any', label: t('Duration Any') },
    { value: 'short', label: t('Duration Short') },
    { value: 'medium', label: t('Duration Medium') },
    { value: 'long', label: t('Duration Long') },
  ];
});
const videoDuration = ref(<SelectItem>{ value: 'any', label: t('Duration Any') });

const getDateLabel = (day: number, whichOne: string) => {
  if (whichOne === 'D') return t('Latest') + ' ' + day + t('Day');
  else if (whichOne === 'M') return t('Latest') + ' ' + day + t('Month');
  else if (whichOne === 'Y') return t('Latest') + ' ' + day + t('Year');
};

const publishedDateFilterOptions = computed(() => {
  return [
    { value: 'any', label: t('Any Date') },
    { value: '1', label: getDateLabel(1, 'D') },
    { value: '5', label: getDateLabel(5, 'D') },
    { value: '10', label: getDateLabel(10, 'D') },
    { value: '30', label: getDateLabel(30, 'D') },
    { value: '60', label: getDateLabel(60, 'D') },
    { value: '120', label: getDateLabel(120, 'D') },
    { value: '365', label: getDateLabel(1, 'Y') },
    { value: '730', label: getDateLabel(2, 'Y') },
    { value: '1095', label: getDateLabel(3, 'Y') },
    { value: '1460', label: getDateLabel(4, 'Y') },
    { value: '1825', label: getDateLabel(5, 'Y') },
  ];
});
const publishedDateFilter = ref(<SelectItem>{ value: 'any', label: t('Any Date') });

const relevanceLanguageOptions = computed(() => {
  return [
    { value: 'ko', label: t('ko') },
    { value: 'en', label: t('en') }, // { value: 'ja', label: t('ja') },    // { value: 'zh', label: t('zh') },
  ];
});
const relevanceLanguage = ref(<SelectItem>{ value: 'ko', label: t('ko') });

const regionCodeOptions = computed(() => {
  return [
    { value: 'KR', label: t('KR') },
    { value: 'US', label: t('US') },
    { value: 'JP', label: t('JP') },
    { value: 'CN', label: t('CN') },
  ];
});
const regionCode = ref(<SelectItem>{ value: 'KR', label: t('KR') });

const getMyItemStyle = () => {
  return 'min-height: 20px; height: 20px; width: 100%';
};

const columns = computed(() => {
  const cols: QTableColumn<VideoItem>[] = [];

  cols.push({
    name: 'title_no_change',
    label: t('title'),
    field: (row) => row.snippet.title,
    align: 'left',
    sortable: true,
  });

  cols.push({
    name: 'publishedAt',
    label: t('publishedAt'),
    field: (row) => {
      //return row.snippet.publishedAt;
      // const timestamp = '2024-07-11T00:45:30Z';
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
    name: 'viewPerHour',
    label: t('viewPerHour'),
    field: (row) => {
      // 1. 데이터 추출
      const totalViews = parseInt(row.statistics.viewCount, 10);
      const publishedDate = new Date(row.snippet.publishedAt);
      const now = new Date();
      // 2. 경과 시간 계산
      const timeDiffMs = now.getTime() - publishedDate.getTime();
      const totalHours = timeDiffMs / (1000 * 60 * 60);
      // 3. 최종 계산 및 결과 저장
      const viewsPerHour = totalHours > 0 ? totalViews / totalHours : totalViews; // 경과 시간이 0이면 조회수 그대로 표시
      return viewsPerHour.toFixed(0);
    },
    align: 'right',
    sortable: true,
    sort: (a, b) => parseInt(a, 10) - parseInt(b, 10),
  });

  cols.push({
    name: 'viewCount',
    label: t('viewCount'),
    field: (row) => row.statistics.viewCount,
    align: 'right',
    sortable: true,
    sort: (a, b) => parseInt(a, 10) - parseInt(b, 10),
  });

  cols.push({
    name: 'commentCount',
    label: t('commentCount'),
    field: (row) => row.statistics.commentCount || '0',
    align: 'right',
    sortable: true,
    sort: (a, b) => parseInt(a, 10) - parseInt(b, 10),
  });

  cols.push({
    name: 'likeCount',
    label: t('likeCount'),
    field: (row) => row.statistics.likeCount || '0',
    align: 'right',
    sortable: true,
    sort: (a, b) => parseInt(a, 10) - parseInt(b, 10),
  });

  cols.push({
    name: 'menu',
    label: '',
    field: () => '',
    align: 'center',
    sortable: true,
  });
  return cols;
});

// function rowClassFn(row: VideoItem): string {
//   return row.kind === selectedStore.value ? 'bg-teal-1 text-bold' : '';
// }

const checkInputsValid = () => true;

const getPublishAfter = (filteredDays: string | undefined) => {
  if (!filteredDays || isNaN(parseInt(filteredDays, 10))) {
    console.error('Invalid filteredDays value:', filteredDays);
    return undefined;
  }
  const date = new Date();
  if (filteredDays === 'any') return undefined;
  date.setDate(date.getDate() - parseInt(filteredDays, 10));
  return date.toISOString();
};

//const onSearch = async () => {
const onSearch = async (pageNo = 1, pageToken = undefined) => {
  try {
    loading.value = true;
    pagination.value.pageCurrent = pageNo; //    console.log('onSearch pageNo =', pageNo, '  page=', pageToken);
    // foundVideoResult.value = foundVideoResult as Video;  return;
    //'https://openapi.naver.com/v1/search/shop.json',
    // const response = await apiYoutube.get('/search/shop.json', {
    let apiPath = '';
    if (import.meta.env.DEV) apiPath = '/search';
    else if (import.meta.env.PROD) apiPath = '/toutube-search';

    foundVideoResult.value = {} as FoundVideoResult;

    const isRealCall = false;
    if (isRealCall) {
      const params = {
        key: import.meta.env.VITE_YOUTUBE_API_KEY,
        part: 'snippet', //반드시 포함해야 하는 파라미터로, API 응답에 포함될 리소스 속성을 쉼표로 구분하여 지정합니다. 보통 snippet을 사용하며, 필수입니다.
        /****************** 필터 파라미터 (0개 또는 1개 선택) ******************
        //forContentOwner: //  (boolean):콘텐츠 파트너 전용. 콘텐츠 소유자 관련 검색을 제한합니다. 다른 특정 필터와 함께 사용할 수 없습니다.
        //forDeveloper: //  (boolean):  개발자 애플리케이션을 통해 업로드된 영상만 검색합니다. 인증 필요.
        //forMine: // (boolean): 인증된 사용자가 소유한 영상만 검색합니다. type=video와 함께 사용해야 하고, 특정 다른 비디오 필터들과 함께 사용할 수 없습니다.
        // 여기까지.

        /****************** 선택적 필터 파라미터 ******************/
        q: searchKey.value, // 검색어. OR (파이프 |) 또는 NOT (-) 연산자를 일부 지원합니다.
        //channelId:  //(string):특정 채널이 생성한 콘텐츠만 검색합니다.
        //channelType: AnalyserNode, //  (string):채널 유형 지정 (any, show). show: //YouTube Shows 채널만 검색 (YouTube에서 TV 프로그램, 시리즈 같은 쇼 전용 채널).
        //eventType: // (string):방송 이벤트 필터 (live, completed, upcoming). type=video 일경우만.... 필수.
        // location: // (string) + locationRadius (string): 지도상 특정 반경 내 영상만 검색. type=video 필수. 반경은 km, m, ft, mi 단위 사용.
        maxResults: 50, //반환할 최대 항목 수 (0~50, 기본 5).
        //onBehalfOfContentOwner // (string):콘텐츠 파트너용. CMS 사용자로 로그인하여 콘텐츠 소유자를 지정할 때 사용.
        //order: order.value, //'viewCount', // (string):// 결과 정렬 기준.date, rating, relevance (기본), title, videoCount, viewCount
        pageToken: pageToken, // (string):페이지네이션을 위한 토큰 (nextPageToken, prevPageToken과 연계).
        //pageToken: 'CDIQAA', //  "CDIQAA"
        publishedAfter: getPublishAfter(publishedDateFilter.value.value), //'2024-01-01T00:00:00Z', // (string):RFC 3339 형식의 날짜 시간으로, 검색 범위를 제한.
        //publishedBefore: // (string):RFC 3339 형식의 날짜 시간으로, 검색 범위를 제한.
        regionCode: regionCode.value, // (string):특정 국가(ISO 3166-1 alpha-2 코드)에서 볼 수 있는 콘텐츠로 제한.
        relevanceLanguage: relevanceLanguage.value, // (string):언어 기준으로 결과의 관련성을 높임 (예: ko, en, zh-Hans).
        //safeSearch: // (string):콘텐츠 필터링 수준 (none, moderate 기본).
        //topicId: // (string):특정 토픽으로 필터. Freebase 토픽 ID 사용.
        type: 'video', // (string):검색 대상 리소스 유형. 기본은 video,channel,playlist. (예: video).
        /****************** 기타 비디오 관련 필터 (모두 type=video 요구) ******************/
        // videoCaption: 'any', // (string):영상 셋플링 (any, cc, td).
        // videoDefinition: 'any', // (string):영상 정의 (any, hd, sd).
        // videoDimension: '2d', // (string):2D, 3D.
        videoDuration: videoDuration.value, // (string):short, medium, long.short:4분 이하, medium:4분~20분 long:20분이상
        //videoEmbeddable: 'true', // (string):true, false.
        // videoLicense: 'any', // (string):any, creativeCommons, youtube.
        // videoSyndicated: 'true', // (string):true, false.
        // videoType: 'any', // (string):any, episode, movie, short.
        //videoCategoryId:  // (string):Freebase 토픽 ID.
      };
      const resp = await apiYoutube.get(apiPath, { params: params });

      searchVideoResult.value = resp.data as SearchVideoResult;
      console.log(' searchVideoResult=', searchVideoResult.value);
      pagination.value.pageInfo = searchVideoResult.value.pageInfo;
      pagination.value.pageCurrent = pageNo;
      pagination.value.nextPageToken = searchVideoResult.value.nextPageToken;
      pagination.value.prevPageToken = searchVideoResult.value.prevPageToken;

      const videoIds = searchVideoResult.value.items.map((d: SearchVideoItem) => d.id.videoId);
      const videoParams = {
        key: import.meta.env.VITE_YOUTUBE_API_KEY,
        id: videoIds.join(','), // The Search Key
        part: 'snippet,statistics', // Specifies the part of the resource to include in the response
        // maxResults: 50, // The number of results to retrieve (up to 50 per page)
      };
      if (searchVideoResult.value.items.length > 0) {
        const apiPath = '/videos';
        const resp2 = await apiYoutube.get(apiPath, {
          params: videoParams,
        });
        console.log('foundVideoResult=', resp2.data);
        foundVideoResult.value = resp2.data as FoundVideoResult;
      }
    } else {
      /*  for testing */
      foundVideoResult.value = FoundVideoResultSample;
    }
    loading.value = false;
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
  }
};
const copyToClipboard = async (video: VideoItem) => {
  await navigator.clipboard.writeText(JSON.stringify(video));
  alert(t('Copied to clipboard'));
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

const onExpandRow = async (row: VideoItem, showInfo: boolean) => {
  if (showInfo === false) return;
  row.channelThumbnailUrl = row.snippet.thumbnails.default.url;
  //let newPath = '';
  // if (import.meta.env.DEV) newPath = '/search';
  // else if (import.meta.env.PROD) newPath = '/toutube-search';
  const resp = await apiYoutube.get('/channels', {
    params: {
      key: import.meta.env.VITE_YOUTUBE_API_KEY,
      part: 'snippet',
      id: row.snippet.channelId,
    },
  });
  console.log('resp.data.items=', resp.data.items);
  row.channelThumbnailUrl = resp.data.items[0].snippet.thumbnails.default.url;
};

const getShortText = (val: string | number) => {
  if (typeof val === 'string' && val.length > 60) {
    let newVal = val.slice(1, 60);
    newVal += ' ...';
    return newVal;
  } else return val;
};
onBeforeMount(() => {
  pagination.value.pageInfo = searchVideoResult.value.pageInfo;
  pagination.value.pageCurrent = 0;
  pagination.value.nextPageToken = searchVideoResult.value.nextPageToken;
  pagination.value.prevPageToken = searchVideoResult.value.prevPageToken;
  //console.log('pagination.value=', pagination.value);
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
