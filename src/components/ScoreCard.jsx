function ScoreCard({ currentScore, highestScore }) {
  return (
    <div className="score-card">
      <p className="p score-card__p">
        Current Score <span className="span p__span">{currentScore}</span>
      </p>
      <p className="p score-card__p">
        Highest Score <span className="span p__span">{highestScore}</span>
      </p>
    </div>
  );
}

export default ScoreCard;
