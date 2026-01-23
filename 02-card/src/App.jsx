import React from 'react'
import Cards from './components/card'
const App = () => {
  const jobs = [
  {
    id: 1,
    company: "Amazon",
    posted: "5 days ago",
    title: "Senior UI/UX Designer",
    type: "Part-time",
    level: "Senior level",
    salary: "$120/hr",
    location: "San Francisco, CA",
    applyText: "Apply now",
    saved: false
  },
  {
    id: 2,
    company: "Google",
    posted: "2 days ago",
    title: "Frontend Developer",
    type: "Full-time",
    level: "Mid level",
    salary: "$95/hr",
    location: "New York, USA",
    applyText: "Apply now",
    saved: true
  },
  {
    id: 3,
    company: "Microsoft",
    posted: "1 week ago",
    title: "Product Designer",
    type: "Remote",
    level: "Senior level",
    salary: "$110/hr",
    location: "Seattle, WA",
    applyText: "Apply now",
    saved: false
  },
  {
    id: 4,
    company: "Netflix",
    posted: "3 days ago",
    title: "UI Designer",
    type: "Contract",
    level: "Junior level",
    salary: "$70/hr",
    location: "Los Angeles, CA",
    applyText: "Apply now",
    saved: false
  },
  {
    id: 5,
    company: "Meta",
    posted: "6 hours ago",
    title: "UX Researcher",
    type: "Full-time",
    level: "Senior level",
    salary: "$130/hr",
    location: "Austin, TX",
    applyText: "Apply now",
    saved: true
  },
  {
    id: 6,
    company: "Tesla",
    posted: "4 days ago",
    title: "Mobile App Developer",
    type: "Full-time",
    level: "Mid level",
    salary: "$105/hr",
    location: "Palo Alto, CA",
    applyText: "Apply now",
    saved: false
  },
  {
    id: 7,
    company: "Adobe",
    posted: "10 days ago",
    title: "Interaction Designer",
    type: "Part-time",
    level: "Mid level",
    salary: "$85/hr",
    location: "San Jose, CA",
    applyText: "Apply now",
    saved: true
  },
  {
    id: 8,
    company: "Airbnb",
    posted: "1 day ago",
    title: "Visual Designer",
    type: "Remote",
    level: "Junior level",
    salary: "$75/hr",
    location: "Chicago, IL",
    applyText: "Apply now",
    saved: false
  },
  {
    id: 9,
    company: "LinkedIn",
    posted: "2 weeks ago",
    title: "UX Writer",
    type: "Contract",
    level: "Senior level",
    salary: "$90/hr",
    location: "Sunnyvale, CA",
    applyText: "Apply now",
    saved: false
  },
  {
    id: 10,
    company: "Spotify",
    posted: "8 days ago",
    title: "Design System Engineer",
    type: "Full-time",
    level: "Senior level",
    salary: "$125/hr",
    location: "Boston, MA",
    applyText: "Apply now",
    saved: true
  }
];

  return (
    <div className='app'>
      {jobs.map(function(elem){
        return (
          <
            Cards company= {elem.company}
            posted = {elem.posted}
            title = {elem.title}
            type = {elem.type}
            level = {elem.level}
            salary = {elem.salary}
            location = {elem.location}
          
          />
        )
      })}
    </div>
  )
}

export default App
