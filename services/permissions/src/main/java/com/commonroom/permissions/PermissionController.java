package com.commonroom.permissions;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/permissions")
public class PermissionController {
  private static final Map<String, String> ROLES = Map.of("owner", "owner", "editor", "editor", "commenter", "commenter", "viewer", "viewer");

  @GetMapping("/check")
  public Map<String, Object> check(@RequestParam String role, @RequestParam String action) {
    if (!ROLES.containsKey(role)) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown role");
    boolean allowed = switch (action) {
      case "read" -> true;
      case "comment" -> role.equals("owner") || role.equals("editor") || role.equals("commenter");
      case "edit", "share" -> role.equals("owner") || role.equals("editor");
      case "manage_permissions" -> role.equals("owner");
      default -> false;
    };
    return Map.of("role", role, "action", action, "allowed", allowed);
  }
}
