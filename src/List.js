import React from 'react';

const List = ({ people }) => {
  return (
    <>
      {people.length === 0 && <h2>No birthdays today</h2>}
      {people.map((person) => {
        const { id, name, age, image } = person;
        return (
          <article className='person' key={id}>
            <img src={image} alt={name} className="person-img" />
            <div className="person-info">
              <h4>{name}</h4>
              <p>{age} years</p>
            </div>
          </article>
        );
      })}
    </>
  );
};

export default List;
