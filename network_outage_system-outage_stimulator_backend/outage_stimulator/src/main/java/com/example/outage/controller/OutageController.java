package com.example.outage.controller;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.web.bind.annotation.*;
import com.example.outage.model.OutageModel;
import com.example.outage.service.OutageService;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/OutageModel")
@CrossOrigin("http://localhost:3000")  // Allow React frontend to call API in development

public class OutageController {

   private final OutageService service;

   public OutageController(OutageService outageService) {
        this.service = outageService;
    }

   // Runs every 1 minute
   @Scheduled(fixedRate = 60000)
   public void autoGenerateOutage() {
       service.simulateRandomOutage();
       System.out.println("⚡ Auto-simulated outage inserted in DB");
   }
// New GET endpoint to fetch active outages
   @GetMapping("/current")
   public List<OutageModel> getCurrentOutages() {
       LocalDateTime now = LocalDateTime.now();
       return service.getActiveOutages(now);
   }
}

