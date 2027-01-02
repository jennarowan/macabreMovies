const Course = () => {

  const courses = [
    {
      name: 'Half Stack application development',
      id: 1,
      parts: [
        {
          name: 'Fundamentals of React',
          numExercises: 10,
          id: 1
        },
        {
          name: 'Using props to pass data',
          numExercises: 7,
          id: 2
        },
        {
          name: 'State of a component',
          numExercises: 14,
          id: 3
        },
        {
          name: 'Redux',
          numExercises: 11,
          id: 4
        }
      ]
    },
    {
      name: 'Node.js',
      id: 2,
      parts: [
        {
          name: 'Routing',
          numExercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          numExercises: 7,
          id: 2
        }
      ]
    }
  ]

  return (

    <>
      {
        courses.map(course =>
          <div key={course.id}>
            <Header course={course.name} />
            <Content parts={course.parts} />
            <Total parts={course.parts} />
          </div>
        )
      }
    </>

  )

}

const Header = ({ course }) => {

  return (
    <h1>{course}</h1>
  )

}

const Content = ({ parts }) => {

  return (
    <>
      {
        parts.map(part =>
          <p key={part.id}>
            {part.name} {part.numExercises}
          </p>
        )
      }
    </>
  )

}

const Total = ({ parts }) => {

  return (
    <p>
      Number of exercises {
        parts
          .map(part => part.numExercises)
          .reduce((total, x) => (total || 0) + x, 0)
      }
    </p>
  )

}

export default Course
