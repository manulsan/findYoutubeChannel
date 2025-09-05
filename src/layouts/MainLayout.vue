<template>
  <q-layout view="HHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title @click="$router.push('/')" style="cursor: pointer">
          {{ $t('YouTube,Naver Search') }}
          <q-badge class="q-ml-none" color="teal" align="top">v1.9</q-badge>
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered :width="200">
      <q-list>
        <template v-for="(menu, index) in leftMenus" :key="index">
          <EssentialLink v-bind="menu" @onParentClick="(p) => toggleParentMenu(p)" />
          <q-separator />
        </template>

        <div class="q-pa-md absolute-bottom">
          <LanguageSwitcher />
        </div>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeMount } from 'vue';
import { useI18n } from 'vue-i18n';
import LanguageSwitcher from 'components/LanguageSwitcher.vue';
import EssentialLink, { type LeftMenuProp } from 'components/EssentialLink.vue';

import { useUserSettingStore } from 'src/stores/user-setting';
import { useScreenUtil } from 'src/composables/useScreenUtil';

const { isMobile } = useScreenUtil();
console.log('isMobile=', isMobile.value);
const leftDrawerOpen = ref(false);
const userSettingStore = useUserSettingStore();
const { locale } = useI18n({ useScope: 'global' });

const leftMenus = ref<LeftMenuProp[]>([
  {
    name: 'YouTube',
    icon: 'live_tv',
    showChild: true,
    items: [
      {
        title: 'Video Search',
        caption: 'Find Video From YouTube',
        icon: 'video_library',
        to: '/video',
      },
      {
        title: 'Channel Search',
        caption: 'Find Channel From YouTube',
        icon: 'camera',
        to: '/channel',
      },
    ],
  },
  {
    name: 'Naver',
    icon: 'shopping_cart',
    showChild: true,
    items: [
      {
        title: 'Find Store',
        caption: 'Find Store Ranking from Naver',
        icon: 'store',
        to: '/video',
      },
      // {
      //   title: 'Find Friend',
      //   caption: 'Find Channeling check',
      //   icon: 'person_outline',
      //   to: '/channel',
      // },
    ],
  },
]);
//});

const toggleParentMenu = (p: LeftMenuProp) => {
  console.log('p=', p);
  const findIndex = leftMenus.value.findIndex((m) => m.name === p.name);
  console.log('p=', p);

  if (findIndex != undefined && findIndex !== -1) {
    leftMenus.value = leftMenus.value.map((m) =>
      m.name === p.name ? { ...m, showChild: !m.showChild } : m,
    );
  }
};

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

onMounted(() => {
  //userSettingStore.load();
  const language = localStorage.getItem('userLanguage');
  locale.value = language ?? 'ko-KR'; // locale.value = language ?? 'en-US';
});

onBeforeMount(() => {
  userSettingStore.load();
});
</script>
