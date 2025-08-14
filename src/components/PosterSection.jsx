export default function PosterSection({ date, festivalData }) {
  return (
    <div className="lineup-container">
      <div className="day-container">
        <h3>{date}</h3>
      </div>
      {festivalData
        .filter((item) => item.date == date)
        .sort((a, b) => a.importance - b.importance)
        .map((item, index) => {
          return (
            <p
              key={date + index}
              className={
                item.importance == 4
                  ? 'small'
                  : item.importance == 3
                  ? 'medium'
                  : item.importance == 2
                  ? 'big'
                  : 'giant'
              }
            >
              {item.name}
            </p>
          )
        })}
    </div>
  )
}
