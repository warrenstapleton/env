<script setup lang="ts">
import { getValidatedConfig } from '~~/utils/env';
const config = ref(getValidatedConfig());
console.log('Validated Config:', config.value.exampleVariable);

</script>
<template>
  <div>
    <h1>Environment Variable Example</h1>
    <p>Value: {{config.exampleVariable}}</p>
  </div>
</template>