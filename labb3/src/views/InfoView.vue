<template>
  <div class="info-page">
    <h2>Om Uppgiften</h2>

    <section>
      <h3>Hur installerade jag Vue.js?</h3>
      <p>
        I terminalen började jag med:<br>
        <code>npm create vite@latest ... -- --template vue</code><br>
        och sen: <code>npm install vue-router@4</code>.
      </p>
    </section>

    <section>
      <h3>Vad har gått bra?</h3>
      <p>
        Ja alltså Vue påminde lite om tidigare ramverk med komponenter man använder på det här sättet så i det stora hela har det gått bra. Efter man fått till första sidan med den "layouten" som krävs känns det lite som den jobbade av sig själv. Nu Följde jag en guide ganska punkt till pricka, så utan den hade det förmodligen inte gått något vidare.
      </p>
    </section>

    <section>
      <h3>Vad upplevdes svårt?</h3>
      <p>
        Allt. Det har gått bra, men det har varit svårt. Som jag skrev ovan så påminner Vue lite om tidigare ramverk men med det sagt, när allt blir så modulärt, eller vad man nu kallar det, är det ganska lätt att något påverkar från ett annat håll som man inte upptäcker förns senare. Jag prövade först att med hjälp av föreläsning och dokumentation att lösa uppgiften och det gick inge vidare, så jag valde att följa en tutorial som var så nära uppgiften som möjligt.
      </p>
    </section>

    <section>
      <h3>Vill jag arbeta mer med Vue?</h3>
      <p>
        Asså sure. Inte jättetaggad men jag förstår vad de ger för fördelar. Jag är dock mer utav en backend programmerare så tycker sånt här sällan ger mer fördelar än nackdelar. Jag kan tänka mig för en uux:are med smak kan det definitivt vara en fördel med Vue.
      </p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'InfoView'
}
</script>

<style scoped>
h2 {
    color: black;
}

.info-page {
  background: white;
  padding: 20px;
  border: 1px solid #ccc;
}

.info-page h2 {
  margin-bottom: 20px;
}

.info-page section {
  margin-bottom: 20px;
}

.info-page h3 {
  margin-bottom: 8px;
  font-size: 1.1rem;
}

code {
  background: black;
  padding: 2px 5px;
  font-family: monospace;
}
</style>