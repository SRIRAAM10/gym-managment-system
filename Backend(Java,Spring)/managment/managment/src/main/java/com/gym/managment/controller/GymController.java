package com.gym.managment.controller;

import com.gym.managment.model.Gym;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.gym.managment.service.GymService;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/gym")
public class GymController {

    @Autowired
    GymService service;
    @GetMapping("/getAllMembers")
    public ResponseEntity<List<Gym>> findAll() {
      return new  ResponseEntity<>(service.findAll(), HttpStatus.OK);


    }
    @GetMapping("/getAllMembers/{id}")
    public ResponseEntity<Gym> find(@PathVariable int id)
    {
        return new ResponseEntity<>(service.find(id),HttpStatus.OK);

    }
    @PostMapping("/postMembers")
    public ResponseEntity<?> postMembers(@RequestBody Gym gym)
    {
        try {

            if (gym.getName() == null || gym.getName().trim().isEmpty()
                    || gym.getDOJ() == null) {

                return new ResponseEntity<>(
                        "Fields cannot be empty",
                        HttpStatus.BAD_REQUEST
                );
            }

            if (service.find(gym.getId()) != null) {
                return new ResponseEntity<>(
                        "ID already exists",
                        HttpStatus.CONFLICT
                );
            }

            Gym gym1 = service.postMembers(gym);

            return new ResponseEntity<>(gym1, HttpStatus.CREATED);

        } catch (Exception e) {
            return new ResponseEntity<>(
                    e.getMessage(),
                    HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
    @PutMapping("/putMembers/{id}")
    public ResponseEntity<?> putMembers(@PathVariable int id,@RequestBody Gym gym)

    {
        try {
            Gym gym1 = service.putMembers(id, gym);
            if (gym1 != null)
                return new ResponseEntity<>(gym1, HttpStatus.OK);
            else {
                return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
            }
        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);

        }

    }
    @DeleteMapping("deleteMembers/{id}")
    public ResponseEntity<String> deleteMembers(@PathVariable int id)
    {
        Gym gym =service.find(id);
        if(gym != null)
        {
            service.deleteMembers(id);
           return new ResponseEntity<>("Deleted",HttpStatus.OK);
        }
        else {
            return new ResponseEntity<>("Not Deleted",HttpStatus.NOT_FOUND);
        }
    }
}
