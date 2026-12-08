'use strict';
const form = document.querySelector('#guess-form');
const input = document.querySelector('#guess-input');
const feedback = document.querySelector('#feedback');
const remainingOutput = document.querySelector('#remaining');
const winsOutput = document.querySelector('#wins');
const roundsOutput = document.querySelector('#rounds');
const soundButton = document.querySelector('#sound-toggle');
const adaptiveOutput = document.querySelector('#guess-difficulty-note');
let secret = randomNumber();let guessesLeft=10;let limit=10;let wins=0;let rounds=0;let soundEnabled=true;let recentResults=[];let attemptsUsed=0;
function randomNumber(){return Math.floor(Math.random()*100)+1;}
function beep(frequency=520){if(!soundEnabled)return;try{const ctx=new(window.AudioContext||window.webkitAudioContext)();const osc=ctx.createOscillator();const gain=ctx.createGain();osc.frequency.value=frequency;gain.gain.value=.035;osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.12);osc.onended=()=>ctx.close();}catch{}}
function draw(){remainingOutput.textContent=String(guessesLeft);winsOutput.textContent=String(wins);roundsOutput.textContent=String(rounds);adaptiveOutput.textContent=`Current round: ${limit} guesses${document.querySelector('#adaptive-guess').checked?' · adaptive mode on':' · standard mode'}.`;}
function adaptLimit(){if(!document.querySelector('#adaptive-guess').checked){limit=10;return;}if(recentResults.length<2)return;const last=recentResults.slice(-3);const fastWins=last.filter(x=>x.won&&x.attempts<=5).length;const losses=last.filter(x=>!x.won).length;if(fastWins>=2)limit=Math.max(7,limit-1);else if(losses>=2)limit=Math.min(12,limit+1);}
function newRound(){secret=randomNumber();guessesLeft=limit;attemptsUsed=0;input.value='';draw();input.focus();}
function finishRound(won){recentResults.push({won,attempts:attemptsUsed});recentResults=recentResults.slice(-6);rounds+=1;if(won)wins+=1;adaptLimit();newRound();}
form.addEventListener('submit',event=>{event.preventDefault();const raw=input.value.trim();const number=Number(raw);if(raw===''||!Number.isInteger(number)||number<1||number>100){feedback.textContent='Enter a whole number from 1 to 100. This does not use a guess.';beep(200);return;}guessesLeft-=1;attemptsUsed+=1;if(number===secret){feedback.textContent=`Correct! The secret was ${secret}. A new round has started.`;beep(880);finishRound(true);}else if(guessesLeft===0){feedback.textContent=`No guesses left. The secret was ${secret}. A new round has started.`;beep(260);finishRound(false);}else{feedback.textContent=number>secret?'Too high — try a smaller number.':'Too low — try a bigger number.';beep(460);input.select();}draw();});
document.querySelector('#new-round').addEventListener('click',()=>{newRound();feedback.textContent='New round started. Manual restart does not count as a loss.';});
soundButton.addEventListener('click',()=>{soundEnabled=!soundEnabled;soundButton.textContent=`Sound: ${soundEnabled?'on':'off'}`;soundButton.setAttribute('aria-pressed',String(soundEnabled));});
document.querySelector('#adaptive-guess').addEventListener('change',()=>{if(!document.querySelector('#adaptive-guess').checked)limit=10;draw();});
function updateClock(){document.querySelector('#clock').textContent=new Date().toLocaleTimeString();}updateClock();setInterval(updateClock,1000);draw();
