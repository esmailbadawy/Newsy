async function getStanding(st) {
  let stand = [
    {
      id: 1,
      name: `Egypt`,
      played: 5,
      won: 4,
      drawn: 1,
      lost: 0,
      gaolsFor: 9,
      gaolsAgainst: 2,
      gaolsDiffrence: 4,
      points: 13,
    },
    {
      id: 2,
      name: `Sudan`,
      played: 5,
      won: 4,
      drawn: 1,
      lost: 0,
      gaolsFor: 9,
      gaolsAgainst: 2,
      gaolsDiffrence: 4,
      points: 13,
    },
    {
      id: 3,
      name: `Saudi`,
      played: 5,
      won: 4,
      drawn: 1,
      lost: 0,
      gaolsFor: 9,
      gaolsAgainst: 2,
      gaolsDiffrence: 4,
      points: 13,
    },
    {
      id: 4,
      name: `Palestine`,
      played: 5,
      won: 4,
      drawn: 1,
      lost: 0,
      gaolsFor: 9,
      gaolsAgainst: 2,
      gaolsDiffrence: 4,
      points: 13,
    },
    {
      id: 5,
      name: `Yeman`,
      played: 5,
      won: 4,
      drawn: 1,
      lost: 0,
      gaolsFor: 9,
      gaolsAgainst: 2,
      gaolsDiffrence: 4,
      points: 13,
    },
    {
      id: 6,
      name: `Syria`,
      played: 5,
      won: 4,
      drawn: 1,
      lost: 0,
      gaolsFor: 9,
      gaolsAgainst: 2,
      gaolsDiffrence: 4,
      points: 13,
    },
    {
      id: 7,
      name: `Morroco`,
      played: 5,
      won: 4,
      drawn: 1,
      lost: 0,
      gaolsFor: 9,
      gaolsAgainst: 2,
      gaolsDiffrence: 4,
      points: 13,
    },
  ];
  stand.forEach(sta => {
    let stan = document.createElement("tbody");
    stTable = `
      <tr>
          <td>${sta.id}</td>
          <td>${sta.name}</td>
          <td>${sta.played}</td>
          <td>${sta.won}</td>
          <td>${sta.drawn}</td>
          <td>${sta.lost}</td>
          <td>${sta.gaolsFor}</td>
          <td>${sta.gaolsAgainst}</td>
          <td>${sta.gaolsDiffrence}</td>
          <td>${sta.points}</td>
      </tr>
      `;
    stan.innerHTML = stTable
    document.getElementById(st).appendChild(stan);
  });
};





/*
<tbody>
    <tr>
        <td>1</td>
        <td>Egypt</td>
        <td>5</td>
        <td>4</td>
        <td>1</td>
        <td>0</td>
        <td>9</td>
        <td>2</td>
        <td>4</td>
        <td>13</td>
    </tr>
    <tr>
        <td>2</td>
        <td>Sudan</td>
        <td>5</td>
        <td>4</td>
        <td>1</td>
        <td>0</td>
        <td>9</td>
        <td>2</td>
        <td>4</td>
        <td>13</td>
    </tr>
    <tr>
        <td>3</td>
        <td>Saudi</td>
        <td>5</td>
        <td>4</td>
        <td>1</td>
        <td>0</td>
        <td>9</td>
        <td>2</td>
        <td>4</td>
        <td>13</td>
    </tr>
    <tr>
        <td>4</td>
        <td>Palestine</td>
        <td>5</td>
        <td>4</td>
        <td>1</td>
        <td>0</td>
        <td>9</td>
        <td>2</td>
        <td>4</td>
        <td>13</td>
    </tr>
    <tr>
        <td>5</td>
        <td>Eman</td>
        <td>5</td>
        <td>4</td>
        <td>1</td>
        <td>0</td>
        <td>9</td>
        <td>2</td>
        <td>4</td>
        <td>13</td>
    </tr>
    <tr>
        <td>6</td>
        <td>Syria</td>
        <td>5</td>
        <td>4</td>
        <td>1</td>
        <td>0</td>
        <td>9</td>
        <td>2</td>
        <td>4</td>
        <td>13</td>
    </tr>
    <tr>
        <td>7</td>
        <td>Morroco</td>
        <td>5</td>
        <td>4</td>
        <td>1</td>
        <td>0</td>
        <td>9</td>
        <td>2</td>
        <td>4</td>
        <td>13</td>
    </tr>
</tbody> */
