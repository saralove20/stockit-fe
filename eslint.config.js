import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

// 오류를 찾는 규칙만 켠다. 들여쓰기·줄바꿈 같은 서식은 Prettier가 맡는다.
export default [
  { ignores: ['dist/**', 'tools/**', 'CICD/**', 'docker/**', '.bkit/**'] },

  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],

  {
    files: ['src/**/*.{js,vue}'],
    languageOptions: { globals: globals.browser },
    rules: {
      // 디버깅용 console.log 를 막고, 오류 기록용 error·warn 은 허용한다.
      'no-console': ['error', { allow: ['error', 'warn'] }],
      // 일부러 쓰지 않는 값은 이름을 _ 로 시작한다.
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_' }],
      // import 를 빠뜨린 컴포넌트는 빌드가 성공해도 화면에 나오지 않는다. (라우터 컴포넌트는 전역 등록)
      'vue/no-undef-components': ['error', { ignorePatterns: ['RouterLink', 'RouterView'] }],
      'vue/no-undef-properties': 'error',
    },
  },

  {
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
  },
]
