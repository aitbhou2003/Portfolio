// Original portrait coordinates, shared by the SVG clipping path and ASCII renderer.
export const outline = 'M1054 2048L1120 1772Q952 1768 876 1720Q803 1660 881 1493Q920 1400 975 1323L1019 1230L1053 1176Q1061 1132 1092 1100L1092 1067L1122 996Q1127 980 1178 988Q1199 943 1238 939L1293 925L1321 910L1359 890Q1395 804 1436 784L1421 717Q1399 707 1390 683Q1342 630 1320 496Q1280 495 1270 418L1262 405L1281 396L1289 370Q1276 345 1273 323L1270 284Q1260 263 1277 234L1285 215Q1297 183 1331 187L1354 173Q1377 129 1412 139Q1438 116 1489 134Q1515 92 1555 112L1567 121Q1597 110 1611 137Q1635 139 1648 164Q1666 162 1674 188Q1709 174 1716 216Q1732 213 1742 242Q1766 259 1753 292Q1774 309 1764 337Q1784 357 1765 371Q1781 395 1765 421L1755 437Q1790 437 1751 478L1751 503L1737 529Q1747 567 1719 581Q1712 626 1680 650Q1681 685 1693 720L1716 720L1732 734Q1768 733 1791 805L1804 822L1804 831Q1936 875 2000 936Q2082 1011 2050 1158Q2037 1250 2004 1325L1998 1379L1969 1483L1983 1540L1978 1586Q2039 1834 1949 2048Z M1279 422L1311 434L1315 490Q1284 485 1279 422Z'

export const star = `<svg class="star" viewBox="0 0 100 100" aria-hidden="true">
  ${Array.from({length:6},(_,i) => `<rect x="44" y="1" width="12" height="98" transform="rotate(${30*i} 50 50)" fill="currentColor"/>`).join('')}
</svg>`

export const stamp = `<div class="stack-stamp" aria-hidden="true">
  <svg viewBox="0 0 108 108">
    <defs><path id="type-ring" d="M54 54m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0"/></defs>
    <text><textPath href="#type-ring" textLength="267">MONGODB · EXPRESS · REACT · NODE.JS ·</textPath></text>
  </svg>
  ${star}
</div>`

export function portrait(t) {
  return `<div class="visual" role="img" aria-label="${t('Portrait d’Abdellah Ait Bhou', 'Portrait of Abdellah Ait Bhou')}">
    <div class="halo">
      <div class="dial"></div>
      <div class="sun"></div>
      <div class="registration"><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="image-plane">
      <svg class="portrait" viewBox="812 64 1400 1400" aria-hidden="true">
        <defs>
          <clipPath id="silhouette"><path clip-rule="evenodd" d="${outline}"/></clipPath>
        </defs>
        <image width="3072" height="2048" href="/abdellah.webp" clip-path="url(#silhouette)"/>
      </svg>
      <canvas id="code-portrait" aria-hidden="true"></canvas>
    </div>
  </div>`
}
