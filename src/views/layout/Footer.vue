<template>
  <footer class="footer-bottom">
    <p class="copyright">
      Copyright © 2020 - {{ currentYear }}
      <font-awesome-icon icon="heart" />
      <a href="https://github.com/nekolr/saber" target="_blank" rel="noopener noreferrer">Saber 酱</a>
    </p>
  </footer>
</template>
<script>
export default {
  name: "Footer",
  data() {
    return {
      currentYear: new Date().getFullYear(),
    };
  },
};
</script>
<style scoped>
.footer-bottom {
  margin: 0 auto;
  position: fixed;
  bottom: 0;
  font-size: 15px;
  width: 100%;
  background: #fafafa;
  color: #777;
  text-transform: uppercase;
  text-align: center;
  font-family: "Raleway", sans-serif;
}

.footer-bottom p {
  padding: 10px;
  margin: 0;
}

.footer-bottom .fa-heart {
  color: #dd1717;
  margin: 0 5px;
  font-size: 13px;
}

.footer-bottom a {
  color: #d3a8a8;
  text-decoration: none;
}

/* 心跳 */
@keyframes pound {
  50% {
    transform: scale(1.2);
  }
}

.fa-heart {
  animation: pound 0.5s infinite;
}
</style>
