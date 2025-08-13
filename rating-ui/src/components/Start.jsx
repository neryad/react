const Star = ({ star, rating, hover, color, ratingClick, hoverEnter }) => {
  return (
    <span
      className="star"
      style={{ color: star <= (hover || rating) ? color : '#ccc' }}
      onClick={() => ratingClick(star)}
      onMouseEnter={() => hoverEnter(star)}
      onMouseLeave={() => hoverEnter(0)}
    >
      {'\u2605'}
    </span>
  );
};
``;

export default Star;
``;
