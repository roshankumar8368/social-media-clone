package com.gamelog.backend.repositories;


import com.gamelog.backend.models.Game;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GameRepository extends JpaRepository<Game, Long> {
    // We get all the basic save, delete, and find commands for free here.
}